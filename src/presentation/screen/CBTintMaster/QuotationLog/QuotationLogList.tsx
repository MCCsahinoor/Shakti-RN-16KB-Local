import React, {useEffect, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {Colors} from '../../../theme/theme';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {AppDispatch, RootState} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import moment from 'moment';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import {QuotationLogRepository} from '../../../../infrastructure/repositories/CBTintMaster/QuotationLog/QuotationLog.repository';
import {QuotationLogUseCase} from '../../../../domain/useCases/CBTintMaster/QuotationLog/QuotationLog.useCase';
import {
  IQuotationLogDetailsFinalResponse,
  IQuotationLogDetailsReq,
  IQuotationLogFinalResponse,
  IQuotationLogReq,
} from '../../../../domain/repositories/CBTintMaster/IQuotationLogRepository';
import {QuotationLog} from '../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLog.entities';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomFlatList from '../../../components/CustomFlatList';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import LogListItem from './components/QuotationLogListItems';
import {QuotationLogDetailsUseCase} from '../../../../domain/useCases/CBTintMaster/QuotationLog/QuotationLogDetails.useCase';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {colorMixerQuotationDetailsContext} from '../../../context/ColorMixerQuotationDetailsContext';
import {QuotationLogDetailsService} from '../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLogDetailsService.entities';
import QuotationLogListShimmer from './components/QuotationLogListShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useDispatch, useSelector} from 'react-redux';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {
  I_CheckAccess_Req,
  I_CheckAccess_Res,
} from '../../../../domain/repositories/CBTintMaster/IFormulaAndQuoteRepositories';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {FormulaAndQuoteRepository} from '../../../../infrastructure/repositories/CBTintMaster/FormulaAndQuote/FormulaAndQuote.repository';
import {GetAccessUseCase} from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetAccrss.useCase';

const quotationLogRepository = new QuotationLogRepository();
const quotationLogUseCase = new QuotationLogUseCase(quotationLogRepository);
const quotationLogDetailsUseCase = new QuotationLogDetailsUseCase(
  quotationLogRepository,
);
const formulaAndQuoteRepository = new FormulaAndQuoteRepository();
const getAccessUseCase = new GetAccessUseCase(formulaAndQuoteRepository);

const QuotationLogList: React.FC = ({navigation}: any) => {
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [isLoadingApi, setIsLoadingApi] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(1, 'day').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [quotationLog, setQuotationLog] = useState<QuotationLog[]>([]);
  const [selectedRowItem, setSelectedRowItem] = useState('');
  const {refreshFavColorPlate} = colorMixerQuotationDetailsContext();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();

  const {loadMoreData, hasMore, loadMore} = useSearchAndLoadMore(
    quotationLog,
    ['EhCustName', 'EhCustMobile'],
    {itemsPerPage: 10, initialPage: 1},
  );

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  // Fetch Shadecard
  useEffect(() => {
    setIsLoadingApi(true);
    fetchAccessRequest();
  }, [userDetailsData]);

  const handleReset = () => {
    setFromDate(moment().subtract(1, 'day').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setDateRangeVisible(false);
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const fetchAccessRequest = async () => {
    if (userDetailsData) {
      try {
        const data: I_CheckAccess_Req = {
          dealer_code: userDetailsData.default_dlr_code,
          // "dealer_code": "59615",
        };
        const res: I_CheckAccess_Res = await getAccessUseCase.execute(data);
        if (res.data.length > 0) {
          if (res.data[0].ValidateStatus === '0') {
            dispatch(
              showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Confirm Action',
                subHeaderText: res.data[0].Msg,
                confirmActionButtonText: 'OK',
                skipButtonText: 'No',
                allowSkip: false,
                iconName: 'alert',
                onConfirm: () => {
                  navigation.navigate('DrawerStack', {
                    screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                  });
                },
                onSkip: () => {
                  dispatch(hideAlert());
                },
              }) as any,
            );
          } else {
            handleSearch();
          }
        }
      } catch (error: any) {
        CommonToastModel('error', error.message, 3000);
      } finally {
        setIsLoadingApi(false);
      }
    }
  };

  const handleSearch = async () => {
    try {
      setIsLoadingApi(true);
      setIsApiCall(true);
      const data: IQuotationLogReq = {
        frm_dt: fromDate,
        to_dt: toDate,
        keyword: keyword,
      };
      const res: IQuotationLogFinalResponse = await quotationLogUseCase.execute(
        data,
      );
      if (res.ValidUserYN === 'Y') {
        if (res.NoOfRecord > 0) {
          setQuotationLog(res.data);
        } else {
          setQuotationLog([]);
        }
      } else {
        CommonToastModel('error', res.Msg, 3000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setIsLoadingApi(false);
    }
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <CustomDateRangePicker
          label="Date Range"
          selectedFromDate={fromDate}
          selectedToDate={toDate}
          onSelectDateRange={onSelectDateRange}
          isVisible={dateRangeVisible}
          setIsVisible={setDateRangeVisible}
          required={true}
          defaultDateGap={7}
          minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
          maxDate={moment().format('DD-MM-YYYY')}
        />
      ),
    },
    {
      id: 'keyword',
      width: 'full',
      component: (
        <CustomInputField
          requiredStar={false}
          isFloatingLabel={false}
          label="Keyword"
          value={keyword}
          onChangeText={setKeyword}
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
        disabled={isLoadingApi}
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
        disabled={isLoadingApi}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        iconName="search"
        iconFamily="FontAwesome"
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
      />
    </>
  );

  const selectedItem = async (item: QuotationLog) => {
    try {
      if (item && item.EhId) {
        setSelectedRowItem(item.EhId);
        const data: IQuotationLogDetailsReq = {
          eh_id: item.EhId,
        };
        const res: IQuotationLogDetailsFinalResponse =
          await quotationLogDetailsUseCase.execute(data);
        if (res && res.data && res.NoOfRecord > 0) {
          const groupedData = QuotationLogDetailsService.groupByBaseSku(
            res.data,
          );
          refreshFavColorPlate(groupedData);
          const paramsData = {
            customerDetails: item,
            from: 'quotationLog',
            // SkuDetails: groupedData
          };
          navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.ColorMixerQuotationDetails,
            params: paramsData,
          });
        } else {
          CommonToastModel('error', 'No records found.', 3000);
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setSelectedRowItem('');
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Quotation Log'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        disableLocalSearch={quotationLog.length === 0}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoadingApi ? (
        <View style={{marginTop: 10}}>
          <CustomShimmerEffect
            count={8}
            customComponent={<QuotationLogListShimmer />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <View style={{marginBottom: 10}}>
          <CustomFlatList
            data={loadMoreData}
            renderItem={({item}: any) => (
              <LogListItem
                items={item}
                navigation={navigation}
                selectedItem={selectedItem}
                isLoading={selectedRowItem === item.EhId}
              />
            )}
            onEndReached={loadMore}
            isApiCall={true}
            hasMore={hasMore}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default QuotationLogList;
