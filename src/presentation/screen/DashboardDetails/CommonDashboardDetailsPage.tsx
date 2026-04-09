import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import CustomUltraTable from '../../components/CustomUltraTable';
import { AppDispatch, RootState, store } from '../../store';
import { setFilter, resetDashboardSearchFilter } from '../../store/reducers/filterSlice';
import { getInitialDashboardSearchFilter } from '../../store/types/filter.interface';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { LastInvoiceRepository } from '../../../infrastructure/repositories/LastInvoice/LastInvoiceRepository';
import { GetDashboardSalesTrxListUseCase } from '../../../domain/useCases/DashboardDetails/LastInvoice.usecase';
import { I_Get_Dashboard_Sales_Trx_List_Request } from '../../../domain/repositories/ILastInvoiceRepository';
import { DashboardSalesTrxListTransaction } from '../../../domain/entities/DashboardDetails/DashboardSalesTrxListTransaction';
import { InvoivePagination } from '../../../domain/entities/DashboardDetails/InvoivePagination';
import CustomCards from '../../components/CustomCards';
import { Colors, Fonts } from '../../theme/theme';
import { formatIndianCurrency } from '../../utils/formatIndianCurrency';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CommonDashboardFilter from '../Home/HomeComponents/Common/CommonDashboardFilter';
import CustomAlert from '../Home/HomeComponents/Common/CustomAlert';
import { getPageConfig } from './GetPageConfig';
import React from 'react';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import SummaryCardShimmer from './SummaryCardShimmer';

const CommonDashboardDetailsPage = ({ navigation, route }: any) => {
  const pageName: string = route.params.pageName;
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.2 : windowHeight * 0.4;
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [transactions, setTransactions] = useState<
    DashboardSalesTrxListTransaction[]
  >([]);
  const [pagination, setPagination] = useState<InvoivePagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState<React.ReactNode>(null);

  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const getdashboardSalesTrxListRepository =
    new GetDashboardSalesTrxListUseCase(new LastInvoiceRepository());

  const [filterDataPassing, setFilterDataPassing] =
    useState<I_Get_Dashboard_Sales_Trx_List_Request | null>(null);
  const hasFetchedOnFocusRef = useRef(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      dispatch(resetDashboardSearchFilter());
    });
    return unsubscribe;
  }, [navigation, dispatch]);

  const getDashboardSalesTrxList = async (pageNumber: number) => {
    const currentState = store().getState() as RootState;
    const filter =
      currentState.filter.dashboardSearch ?? getInitialDashboardSearchFilter();
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsPaginationLoading(false);
        return;
      }
      if (!pageName) return;
      const credentials: I_Get_Dashboard_Sales_Trx_List_Request = {
        dealerCode: userDetails.default_dlr_code,
        childCode: filter.selectedAccount?.RTLR_CODE ?? 'ALL',
        asOnDate: moment(filter.asOnDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        toDate:
          filter.selectedValue?.value === 'PERIOD'
            ? moment(filter.toDate, 'DD-MM-YYYY').format('DD/MM/YYYY')
            : '',
        type: filter.selectedValue?.value ?? 'MTD',
        indicator: filter.selectedType?.lov_code ?? '2',
        repType:
          pageName && pageName === 'LastInvoice'
            ? 'INV'
            : pageName && pageName === 'DebitNotesDetail'
              ? 'DM'
              : pageName && pageName === 'CreditNotesDetails'
                ? 'CM_OTH'
                : pageName && pageName === 'CreditNotesSchemeDetails'
                  ? 'CM_SCH'
                  : pageName && pageName === 'Payment'
                    ? 'PMT'
                    : pageName && pageName === 'ChequeBounces'
                      ? 'RC'
                      : '',
        pgNo: pageNumber,
      };
      setFilterDataPassing(credentials);
      const response = await getdashboardSalesTrxListRepository.execute(
        credentials,
      );
      setTransactions(response.Transactions);
      setPagination(response.Pagination);
      dispatch(setFilter({ isOpen: false }));
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch sales transaction list', 3000);
    } finally {
      setIsPaginationLoading(false);
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    setIsLoading(true);
    setCurrentPage(1);
    await getDashboardSalesTrxList(1);
  };

  const handleReset = async () => {
    dispatch(resetDashboardSearchFilter());
    setTransactions([]);
    setPagination([]);
    setIsLoading(true);
    setCurrentPage(1);
    await getDashboardSalesTrxList(1);
  };
  const showTrxAlert = (note: any) => {
    console.log("note", note);

    setAlertTitle('Transaction Details');
    setAlertMessage(
      <View>
        <Text style={{ marginBottom: 5 }}>
          <Text style={{ fontWeight: 'bold', fontFamily: Fonts.PoppinsRegular }}>
            Doc No:
          </Text>{' '}
          {note.TrxNumber}
        </Text>
        <Text style={{ marginBottom: 5 }}>
          <Text style={{ fontWeight: 'bold', fontFamily: Fonts.PoppinsRegular }}>
            Scheme ID:
          </Text>{' '}
          {note.SchemeId ?? note.trx_desc1 ?? 'N/A'}
        </Text>
        <Text style={{ marginBottom: 5 }}>
          <Text style={{ fontWeight: 'bold', fontFamily: Fonts.PoppinsRegular }}>
            Description:
          </Text>{' '}
          {note.Description ?? note.trx_desc2 ?? 'N/A'}
        </Text>
      </View>,
    );
    setAlertVisible(true);
  };
  const safePageName = pageName as any;
  const { headerTitle, tableColumns } = getPageConfig(
    safePageName,
    showTrxAlert,
    navigation,
    filterDataPassing,
  );
  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({ isOpen: true }));
      if (!hasFetchedOnFocusRef.current) {
        hasFetchedOnFocusRef.current = true;
        const init = async () => {
          setIsLoading(true);
          await getDashboardSalesTrxList(1);
          setIsLoading(false);
        };
        init();
      }

      return () => {
        setIsLoading(false);
      };
    }, []),
  );

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={headerTitle}
        height={100}
      />
      <CommonDashboardFilter
        onSearch={handleSearch}
        onReset={handleReset}
        isAccountDropdownVisible={true}
        isApiCallInProgress={isLoading}
      />
      {isLoading ? (
        <SummaryCardShimmer isLastInvoice={pageName === 'LastInvoice'} />
      ) : pageName === 'LastInvoice' ? (
        <View style={{ paddingTop: 7, paddingHorizontal: 7 }}>
          <CustomCards>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1, padding: 8 }}>
                <View style={{ paddingTop: 8 }}>
                  <View style={styles.row}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="account-balance-wallet"
                        size={16}
                        color={Colors.GreenColor}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Total Amount:</Text>
                    </View>
                    <Text style={styles.value}>
                      {formatIndianCurrency(pagination[0]?.TotalAmount) || '-'}
                    </Text>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="scale"
                        size={16}
                        color={Colors.color_amber}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Total KG:</Text>
                    </View>
                    <Text style={styles.value}>
                      {formatIndianCurrency(pagination[0]?.TotKg) || '-'}
                    </Text>
                  </View>
                  <View style={[styles.row, { marginBottom: 0 }]}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="local-drink"
                        size={16}
                        color={Colors.color_light_blue}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Total Liter:</Text>
                    </View>
                    <Text style={styles.value}>
                      {formatIndianCurrency(pagination[0]?.TotLtr) || '-'}
                    </Text>
                  </View>
                </View>
              </View>

              <Image
                source={require('../../assets/images/paint-bucket.png')}
                style={styles.cardImage}
                resizeMode="contain"
              />
            </View>
          </CustomCards>
        </View>
      ) : (
        <View style={{ paddingTop: 7, paddingHorizontal: 7 }}>
          <CustomCards>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1, padding: 8 }}>
                <View style={{ paddingTop: 8 }}>
                  <View style={styles.row}>
                    <View style={styles.labelContainer}>
                      <Icon
                        name="account-balance-wallet"
                        size={16}
                        color={Colors.GreenColor}
                        style={styles.icon}
                      />
                      <Text style={styles.label}>Total Amount:</Text>
                    </View>
                    <Text style={styles.value}>
                      {formatIndianCurrency(pagination[0]?.TotalAmount) || '-'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </CustomCards>
        </View>
      )}
      <ScrollView
        style={{
          flex: 1,
          padding: 7,
        }}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={4}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={transactions}
            columns={tableColumns}
            fontSize={10}
            autoAdjustRowHeight={true}
            enableGrouping={true}
            groupByField="TrxDlr"
            rowHeight={40}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.RemainingPages
                ? pagination[0].RemainingPages + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getDashboardSalesTrxList(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.PageDescription,
              remaining_page: pagination[0]?.RemainingPages > 0,
            }}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
        <CustomAlert
          visible={alertVisible}
          onClose={() => setAlertVisible(false)}
          title={alertTitle}
          message={alertMessage}
        />
      </ScrollView>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    margin: 12,
  },
  label: {
    fontSize: 12,
    color: '#555',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 6,
  },
  value: {
    fontSize: 12,
    color: Colors.color_black,
    fontFamily: Fonts.PoppinsSemiBold,
    textAlign: 'right',
    lineHeight: 20,
  },
  linearGradient: {
    borderRadius: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardImage: {
    width: 80,
    height: 80,
    opacity: 0.1,
    position: 'absolute',
    right: -10,
    bottom: -10,
  },
});

export default CommonDashboardDetailsPage;
