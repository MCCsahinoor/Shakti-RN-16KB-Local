import React, {useCallback, useState} from 'react';
import {StyleSheet, View, Text, TouchableOpacity, Platform} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {Colors, Fonts} from '../../../theme/theme';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {AppDispatch} from '../../../store';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import {ClosingConfirmationRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/ClosingConfirmationRepository';
import {GetYearMonthUseCase} from '../../../../domain/useCases/AccountsWithBerger/GetYearMonthUseCase';
import {YearMonthResponse} from '../../../../domain/entities/AccountsWithBerger/YearMonthResponse.entities';
import {GetBalVr1UseCase} from '../../../../domain/useCases/AccountsWithBerger/GetBalVr1UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {
  IGetBalVr1Params,
  IInsertClosingConfirmationParams,
} from '../../../../domain/repositories/IClosingConfirmationRepository';
import moment from 'moment';
import {IBalVr1AccountData} from '../../../../domain/entities/AccountsWithBerger/BalVr1AccountData.entities';
import {BalVr1SummaryData} from '../../../../domain/entities/AccountsWithBerger/BalVr1SummaryData.entities';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import ClosingAccountCard from '../Components/ClosingConfirmation/ClosingAccountCard';
import ClosingConfirmationShimmer from '../Components/ClosingConfirmation/ClosingConfirmationShimmer';
import {InsertClosingConfirmationUseCase} from '../../../../domain/useCases/AccountsWithBerger/InsertClosingConfirmationUseCase';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../../presentation/store/reducers/alertSlice';
import {CommonToastModel} from '../../../../presentation/utils/ToastMessageModel';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {ALL_ENDPOINTS} from '../../../../infrastructure/adopter/Endpoints/endpoint';
import {ALL_BASE_URL} from '../../../../infrastructure/adopter/BaseUrl/BaseUrl';
import {CREATE_FORMDATA} from '../../../../infrastructure/services/network/network';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {downloadPdf} from '../../../utils/downloadPdf';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {SafeAreaView} from 'react-native-safe-area-context';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

interface DropdownItem {
  value: string;
  label: string;
}

const ClosingConfirmation = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingYearMonth, setIsLoadingYearMonth] = useState(true);
  const [yearMonth, setYearMonth] = useState<YearMonthResponse | null>(null);
  const [accounts, setAccounts] = useState<IBalVr1AccountData[]>([]);
  const [summary, setSummary] = useState<BalVr1SummaryData | null>(null);
  const [selectedAllCheck, setSelectedAllCheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const closingConfirmationRepository = new ClosingConfirmationRepository();
  const getYearMonthUseCase = new GetYearMonthUseCase(
    closingConfirmationRepository,
  );
  const getBalVr1UseCase = new GetBalVr1UseCase(closingConfirmationRepository);
  const insertClosingConfirmationUseCase = new InsertClosingConfirmationUseCase(
    closingConfirmationRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    accounts,
    [],
    {
      itemsPerPage: 10,
    },
  );
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [allApprovedConfirmation, setAllApprovedConfirmation] = useState(false);

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      getYearMonth();
      getBalVr1();
      resetLoadMore();
      return () => {
        setIsLoading(true);
        setSelectedDate(new Date());
        setSelectedAllCheck(false);
      };
    }, []),
  );

  const getYearMonth = async () => {
    try {
      setIsLoadingYearMonth(true);
      const response = await getYearMonthUseCase.execute();
      setYearMonth(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingYearMonth(false);
    }
  };

  const getBalVr1 = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const params: IGetBalVr1Params = {
        DealerCode: userDetails.default_dlr_code,
        YR: moment(selectedDate).format('YYYY').toString(),
        MNTH: moment(selectedDate).format('MM').toString(),
      };
      const response = await getBalVr1UseCase.execute(params);
      const mappedAccounts = response.accounts.map(
        (item: IBalVr1AccountData) => ({
          ...item,
          total_bill_to: item.total_bill_to.toString(),
          total_cc_bill_to: item.total_cc_bill_to.toString(),
          acceptChecked: item.cc_accept_yn === 'Y' ? true : false,
          declineChecked: item.cc_accept_yn === 'N' ? true : false,
          declineReason: item.cc_reason || '',
        }),
      );
      console.log('mappedAccounts:', mappedAccounts);
      setAccounts(mappedAccounts);
      setSummary(response.summary);
      setAllApprovedConfirmation(
        mappedAccounts.every(
          (account: IBalVr1AccountData) => account.cc_accept_yn === 'Y',
        ),
      );
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedDate(new Date());
    setAccounts([]);
    setSummary(null);
    setSelectedAllCheck(false);
    setAllApprovedConfirmation(false);
    resetLoadMore();
    getBalVr1();
  };

  const handleSearch = () => {
    getBalVr1();
  };

  const handleHistory = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ClosingConfirmationHistory,
    });
  };

  const onApproveAllChange = () => {
    setSelectedAllCheck(!selectedAllCheck);
    const updatedAccounts = accounts.map(account => {
      if (account.confirmed_yn !== 'Y' && account.account_or_bill_to === 'A') {
        return {
          ...account,
          acceptChecked: !selectedAllCheck,
          declineChecked: false,
        };
      }
      return account;
    });
    setAccounts(updatedAccounts);
    setAllApprovedConfirmation(
      updatedAccounts.every(
        (account: IBalVr1AccountData) => account.cc_accept_yn === 'Y',
      ),
    );
  };

  const submitAll = () => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Submit All Confirmations',
        subHeaderText: 'Do you want to save the changes?',
        confirmActionButtonText: 'Save',
        skipButtonText: 'Cancel',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          insertAllClosingConfirmation();
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const insertAllClosingConfirmation = async () => {
    try {
      setIsSubmitting(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        dispatch(hideAlert());
        setIsSubmitting(false);
        return;
      }

      const insertJSON = accounts
        .filter(item => item.acceptChecked && item.confirmed_yn === 'N')
        .map(item => ({
          cc_dlr_code: item.RTLR_CODE,
          cc_o_bal: item.OPEN_AMT,
          cc_debit: item.DR,
          cc_credit: item.CR,
          cc_bal: item.AMT,
          cc_accept_yn: 'Y',
          cc_bill_to: 0,
          cc_reason: item.declineReason ? item.declineReason : '',
        }));

      console.log('Insert JSON:', insertJSON);

      if (insertJSON.length === 0) {
        CommonToastModel('warning', 'No confirmations to submit', 2000);
        dispatch(hideAlert());
        setIsSubmitting(false);
        return;
      }

      const params: IInsertClosingConfirmationParams = {
        DealerCode: userDetails.default_dlr_code,
        Year: moment(selectedDate).format('YYYY').toString(),
        Month: moment(selectedDate).format('MM').toString(),
        ClosingConfirmationJson: JSON.stringify(insertJSON),
      };

      const response = await insertClosingConfirmationUseCase.execute(params);
      console.log('response:', response);
      if (response.ValidUserYN == 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Closing confirmation submitted successfully',
            3000,
          );
          getBalVr1();
          setSelectedAllCheck(false);
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to submit closing confirmation',
            2000,
          );
        }
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      console.log('error:', error);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSOAreport = async (retailerCode: string) => {
    setIsDownloading(true);
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsDownloading(false);
      return;
    }
    const credentials = {
      DealerCode: userDetails.default_dlr_code,
      Year: moment(selectedDate).format('YYYY').toString(),
      Month: moment(selectedDate).format('MM').toString(),
      type: 'R',
      bill_to_code: '0',
    };
    const formData = CREATE_FORMDATA(credentials);
    downloadPdf({
      endpoint: ALL_BASE_URL.baseUrlShakti + ALL_ENDPOINTS.GetSOA,
      formData,
      fileNamePrefix: 'closing_confirmation_soa',
      userDetails,
      onSuccess: filePath => {
        setPdfFilePath(filePath);
        setShowPdfViewer(true);
        setIsDownloading(false);
      },
      onError: error => {
        console.log('PDF download error:', error);
        setIsDownloading(false);
        CommonToastModel('error', 'Failed to download PDF', 3000);
      },
    });
  };

  const submitConfirmation = (item: IBalVr1AccountData) => {
    // Check if at least one checkbox is selected
    if (!item.acceptChecked && !item.declineChecked) {
      CommonToastModel(
        'error',
        'Please select either Agree or Disagree before submitting',
        2000,
      );
      return;
    }

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Submit Closing Confirmation',
        subHeaderText: `Are you sure you want to submit confirmation for ${
          item.RTLR_NAME || item.RTLR_CODE
        }?`,
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          insertClosingConfirmation(item);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const insertClosingConfirmation = async (item: IBalVr1AccountData) => {
    try {
      setIsSubmitting(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsSubmitting(false);
        dispatch(hideAlert());
        return;
      }
      const insertJSON = {
        cc_dlr_code: item.RTLR_CODE,
        cc_o_bal: item.OPEN_AMT,
        cc_debit: item.DR,
        cc_credit: item.CR,
        cc_bal: item.AMT,
        cc_accept_yn: item.acceptChecked === true ? 'Y' : 'N',
        cc_bill_to: 0,
        cc_reason: item.declineReason ? item.declineReason : '',
      };
      const params: IInsertClosingConfirmationParams = {
        DealerCode: userDetails.default_dlr_code,
        Year: moment(selectedDate).format('YYYY').toString(),
        Month: moment(selectedDate).format('MM').toString(),
        ClosingConfirmationJson: JSON.stringify([insertJSON]),
      };
      const response = await insertClosingConfirmationUseCase.execute(params);
      if (response.ValidUserYN == 'Y') {
        if (response.NoOfRecord !== 0) {
          CommonToastModel(
            'success',
            response.Msg || 'Closing confirmation submitted successfully',
            3000,
          );
          getBalVr1();
        } else {
          CommonToastModel(
            'error',
            response.Msg || 'Failed to submit closing confirmation',
            2000,
          );
        }
      } else {
        CommonToastModel(
          'error',
          response.Msg || 'Failed to submit closing confirmation',
          2000,
        );
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      console.log('error:', error);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const goToBillTo = (item: IBalVr1AccountData) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ClosingCofirmationBillToDetails,
      params: {
        confirmationItem: item,
        selectedDate: selectedDate,
      },
    });
  };

  const handleApprovalLevelChange = (index: number, value: DropdownItem) => {
    // Handle approval level change
    console.log('Approval level changed:', value);
    const updatedAccounts = accounts.map((account, i) => {
      if (i === index) {
        return {
          ...account,
          account_or_bill_to: value.value,
        };
      }
      return account;
    });
    setAccounts(updatedAccounts);
  };

  const handleAgreementCheckbox = (index: number, isChecked: boolean) => {
    // Handle agreement checkbox
    console.log('Agreement checkbox changed:', isChecked);
    const updatedAccounts = accounts.map((account, i) => {
      if (i === index) {
        return {
          ...account,
          acceptChecked: isChecked,
          declineChecked: isChecked ? false : account.declineChecked,
        };
      }
      return account;
    });
    setAccounts(updatedAccounts);
    setAllApprovedConfirmation(
      updatedAccounts.every(
        (account: IBalVr1AccountData) => account.cc_accept_yn === 'Y',
      ),
    );
  };

  const handleDisagreementCheckbox = (index: number, isChecked: boolean) => {
    // Handle disagreement checkbox
    console.log('Disagreement checkbox changed:', isChecked);
    const updatedAccounts = accounts.map((account, i) => {
      if (i === index) {
        return {
          ...account,
          declineChecked: isChecked,
          acceptChecked: isChecked ? false : account.acceptChecked,
        };
      }
      return account;
    });
    setAccounts(updatedAccounts);
    setAllApprovedConfirmation(
      updatedAccounts.every(
        (account: IBalVr1AccountData) => account.cc_accept_yn === 'Y',
      ),
    );
  };

  const handleReasonChange = (index: number, text: string) => {
    // Handle reason text change
    console.log('Reason changed:', text);
    const updatedAccounts = accounts.map((account, i) => {
      if (i === index) {
        return {
          ...account,
          declineReason: text,
        };
      }
      return account;
    });
    setAccounts(updatedAccounts);
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'monthYear',
      width: 'full',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={setSelectedDate}
          minimumDate={yearMonth?.minDate || new Date(2001, 0)}
          maximumDate={yearMonth?.maxDate || new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
          disabled={isLoadingYearMonth}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={handleSearch}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  // Render item for FlatList
  const renderAccountCard = ({
    item,
    index,
  }: {
    item: IBalVr1AccountData;
    index: number;
  }) => (
    <ClosingAccountCard
      item={item}
      index={index}
      summary={summary}
      onApprovalLevelChange={value => handleApprovalLevelChange(index, value)}
      onAgreementCheckbox={isChecked =>
        handleAgreementCheckbox(index, isChecked)
      }
      onDisagreementCheckbox={isChecked =>
        handleDisagreementCheckbox(index, isChecked)
      }
      onReasonChange={text => handleReasonChange(index, text)}
      onSubmitConfirmation={submitConfirmation}
      onGoToBillTo={goToBillTo}
      onGetSOAreport={getSOAreport}
    />
  );

  if (showPdfViewer && pdfFilePath) {
    return (
      <CustomPdfViewer
        visible={showPdfViewer}
        filePath={pdfFilePath}
        onClose={() => setShowPdfViewer(false)}
        showShare={true}
      />
    );
  }

  return (
    <View style={{flex: 1}}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Closing Confirmation'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      <View style={{flex: 1, position: 'relative'}}>
        {isLoading ? (
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <CustomShimmerEffect
              count={1}
              customComponent={
                <ClosingConfirmationShimmer showAsOnShimmer={true} />
              }
              height={400}
              width="100%"
              borderRadius={10}
            />
          </View>
        ) : (
          <>
            <View style={closingConfirmationStyles.listContainer}>
              {summary && (
                <View style={closingConfirmationStyles.asOnApproveAllRow}>
                  <View style={closingConfirmationStyles.leftSection}>
                    {!allApprovedConfirmation && (
                      <View
                        style={
                          closingConfirmationStyles.approveAllRightContainer
                        }>
                        <BouncyCheckbox
                          size={22}
                          fillColor={Colors.primary_shades_bg_5}
                          unFillColor={Colors.primary_tints_bg_10}
                          text="Approve All"
                          textStyle={closingConfirmationStyles.approveAllLabel}
                          isChecked={selectedAllCheck}
                          useBuiltInState={false}
                          onPress={onApproveAllChange}
                        />
                      </View>
                    )}
                  </View>
                  <View style={closingConfirmationStyles.rightSection}>
                    <Text style={closingConfirmationStyles.asOnText}>
                      As on: {summary.ason}
                    </Text>
                  </View>
                </View>
              )}

              <CustomFlatList
                data={loadMoreData}
                renderItem={renderAccountCard}
                keyExtractor={(item, index) =>
                  item.RTLR_CODE + index.toString()
                }
                onEndReached={loadMore}
                onEndReachedThreshold={0.2}
                hasMore={hasMore}
                contentContainerStyle={closingConfirmationStyles.content}
                showShimmer={true}
                shimmerComponent={
                  <ClosingConfirmationShimmer showAsOnShimmer={false} />
                }
                shimmerHeight={400}
                shimmerWidth="100%"
                shimmerBorderRadius={10}
                shimmerCount={1}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled={false}
              />
            </View>

            {/* Submit All button at the bottom - fixed position */}
            {selectedAllCheck && (
              <View style={closingConfirmationStyles.fixedButtonContainer}>
                <CustomButton
                  title="Confirm All"
                  onPress={submitAll}
                  paddingVertical={14}
                  paddingHorizontal={32}
                  fontSize={16}
                  disabled={isLoading}
                  isAPICall={false}
                  radius={0}
                  type="Flat"
                  bgColor={Colors.primary_shades_bg_5}
                  useGradient={true}
                  gradientColors={[
                    Colors.primary_shades_bg_2,
                    Colors.primary_shades_bg_5,
                  ]}
                  iconName="send-o"
                  iconFamily="FontAwesome"
                  iconPosition="left"
                />
              </View>
            )}
          </>
        )}

        <CustomFabButton name="book" onPress={handleHistory} disabled={false} />

        <CustomDownloadModal
          visible={isDownloading}
          onRequestClose={() => setIsDownloading(false)}
          title="Downloading Statement"
          subtitle={`Preparing statement for ${moment(selectedDate).format(
            'MMM YYYY',
          )}`}
          progressText="Processing..."
          footerText="Your PDF will be ready shortly"
        />

        <CustomSubmitModal
          visible={isSubmitting}
          onRequestClose={() => setIsSubmitting(false)}
          title="Closing Confirmation"
          subtitle="Please wait while we process your closing confirmation request"
        />
      </View>
    </View>
  );
};

export const closingConfirmationStyles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  content: {
    padding: 10,
    paddingBottom: 200,
  },
  asOnText: {
    fontSize: 14,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  listContainer: {
    flex: 1,
  },
  loadingMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginBottom: 20,
  },
  loadingText: {
    fontSize: 14,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginLeft: 8,
  },
  asOnContainer: {
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 12,
    borderRadius: 8,
    margin: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  asOnShimmerContainer: {
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 12,
    borderRadius: 8,
    margin: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  asOnShimmerText: {
    height: 16,
    width: '60%',
    borderRadius: 8,
  },
  asOnApproveAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 12,
    borderRadius: 8,
    margin: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  approveAllRightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  approveAllLabel: {
    fontSize: 14,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textDecorationLine: 'none',
    lineHeight: 20,
  },
  leftSection: {
    flex: 1,
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    zIndex: 1000,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});

export default ClosingConfirmation;
