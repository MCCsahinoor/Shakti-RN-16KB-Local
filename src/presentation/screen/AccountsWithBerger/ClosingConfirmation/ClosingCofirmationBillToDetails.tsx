import React, {useCallback, useState} from 'react';
import {View, Text} from 'react-native';
import {closingConfirmationStyles} from './ClosingConfirmation';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {IBalVr1AccountData} from '../../../../domain/entities/AccountsWithBerger/BalVr1AccountData.entities';
import {ClosingConfirmationRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/ClosingConfirmationRepository';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {InsertClosingConfirmationUseCase} from '../../../../domain/useCases/AccountsWithBerger/InsertClosingConfirmationUseCase';
import {CommonToastModel} from '../../../../presentation/utils/ToastMessageModel';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../../presentation/store/reducers/alertSlice';
import moment from 'moment';
import {BalListBillToLvlUseCase} from '../../../../domain/useCases/AccountsWithBerger/BalListBillToLvlUseCase';
import {IGetBalListBillToLvlParams} from '../../../../domain/repositories/IClosingConfirmationRepository';
import {useFocusEffect} from '@react-navigation/native';
import {AccountsEntity} from '../../../../domain/entities/AccountsWithBerger/BalListBillToLvlAcEntity';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomFlatList from '../../../components/CustomFlatList';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import ClosingConfirmationShimmer from '../Components/ClosingConfirmation/ClosingConfirmationShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ClosingBillToCard from '../Components/ClosingConfirmation/ClosingBillToCard';
import {ALL_ENDPOINTS} from '../../../../infrastructure/adopter/Endpoints/endpoint';
import {ALL_BASE_URL} from '../../../../infrastructure/adopter/BaseUrl/BaseUrl';
import {CREATE_FORMDATA} from '../../../../infrastructure/services/network/network';
import CustomPdfViewer from '../../../components/CustomPdfViewer';
import {downloadPdf} from '../../../utils/downloadPdf';
import CustomDownloadModal from '../../../components/CustomDownloadModal';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const ClosingCofirmationBillToDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    confirmationItem,
    selectedDate,
  }: {confirmationItem: IBalVr1AccountData; selectedDate: any} = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [accounts, setAccounts] = useState<AccountsEntity[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const closingConfirmationRepository = new ClosingConfirmationRepository();
  const getBalListBillToLvlUseCase = new BalListBillToLvlUseCase(
    closingConfirmationRepository,
  );
  const insertClosingConfirmationUseCase = new InsertClosingConfirmationUseCase(
    closingConfirmationRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore<AccountsEntity>(accounts, [], {
      itemsPerPage: 10,
      initialPage: 1,
    });
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [pdfFilePath, setPdfFilePath] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getBalListBillToLvl();
      resetLoadMore();
      return () => {
        setIsLoading(true);
        setAccounts([]);
        resetLoadMore();
      };
    }, []),
  );
  const getBalListBillToLvl = async () => {
    try {
      setIsLoading(true);
      if (!confirmationItem || !selectedDate) return;
      const params: IGetBalListBillToLvlParams = {
        DealerCode: confirmationItem.RTLR_CODE,
        YR: moment(selectedDate).format('YYYY').toString(),
        MNTH: moment(selectedDate).format('MM').toString(),
      };
      const response = await getBalListBillToLvlUseCase.execute(params);
      console.log('BalListBillToLvl: ', response);
      const mappedAccounts = response.accounts.map((item: AccountsEntity) => ({
        ...item,
        total_bill_to: item.total_bill_to.toString(),
        total_cc_bill_to: item.total_cc_bill_to.toString(),
        acceptChecked: item.cc_accept_yn === 'Y',
        declineChecked: item.cc_accept_yn === 'N',
        declineReason: item.cc_reason || '',
      }));
      setAccounts(mappedAccounts);
      setSummary(response.summary);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAgreementCheckbox = (
    item: AccountsEntity,
    isChecked: boolean,
  ) => {
    const index = accounts.findIndex(acc => acc === item);
    if (index === -1) return;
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
  };
  const handleDisagreementCheckbox = (
    item: AccountsEntity,
    isChecked: boolean,
  ) => {
    const index = accounts.findIndex(acc => acc === item);
    if (index === -1) return;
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
  };
  const handleReasonChange = (item: AccountsEntity, text: string) => {
    const index = accounts.findIndex(acc => acc === item);
    if (index === -1) return;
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

  const getSOAreport = async (retailerCode: string) => {
    setIsDownloading(true);
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsDownloading(false);
      return;
    }
    const credentials = {
      DealerCode: retailerCode,
      Year: moment(selectedDate).format('YYYY').toString(),
      Month: moment(selectedDate).format('MM').toString(),
      type: 'R',
      bill_to_code: '0',
    };
    const formData = CREATE_FORMDATA(credentials);
    downloadPdf({
      endpoint: ALL_BASE_URL.baseUrlShakti + ALL_ENDPOINTS.GetSOA,
      formData,
      fileNamePrefix: 'closing_confirmation_soa_billto',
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

  const submitConfirmation = (item: AccountsEntity) => {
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

  const insertClosingConfirmation = async (item: AccountsEntity) => {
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
      const params = {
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
          getBalListBillToLvl();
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
      console.log(error);
      dispatch(hideAlert());
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderBillToCard = ({
    item,
    index,
  }: {
    item: AccountsEntity;
    index: number;
  }) => (
    <ClosingBillToCard
      item={item}
      summary={summary}
      onAgreementCheckbox={handleAgreementCheckbox}
      onDisagreementCheckbox={handleDisagreementCheckbox}
      onReasonChange={handleReasonChange}
      onSubmitConfirmation={submitConfirmation}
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
    <View style={closingConfirmationStyles.mainContainer}>
      <CustomInnerPageHeader
        headerTitle="Bill To Details"
        navigation={navigation}
        borderRadius={10}
      />
      {summary && (
        <View style={closingConfirmationStyles.asOnContainer}>
          <Text style={closingConfirmationStyles.asOnText}>
            As on: {summary.ason}
          </Text>
        </View>
      )}
      <View style={{flex: 1}}>
        {isLoading ? (
          <View style={{marginHorizontal: 14, marginTop: 10}}>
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
          <CustomFlatList
            data={loadMoreData}
            renderItem={renderBillToCard}
            keyExtractor={(item, index) => item.RTLR_CODE + index.toString()}
            contentContainerStyle={closingConfirmationStyles.content}
            showsVerticalScrollIndicator={true}
            onEndReached={loadMore}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={
              <ClosingConfirmationShimmer showAsOnShimmer={false} />
            }
            shimmerHeight={400}
            shimmerWidth="100%"
            shimmerBorderRadius={10}
          />
        )}
      </View>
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
  );
};

export default ClosingCofirmationBillToDetails;
