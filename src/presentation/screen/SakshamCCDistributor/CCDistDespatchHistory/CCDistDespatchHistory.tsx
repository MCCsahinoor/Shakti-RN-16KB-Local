import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { RootState } from '../../../store/rootReducer';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { AppDispatch } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { useFocusEffect } from '@react-navigation/native';
import { CCDistDespatchHistoryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistDespatchHistoryRepository';
import { DespatchGetHistoryUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DespatchGetHistoryUseCase';
import { IDespatchGetHistoryParams } from '../../../../domain/repositories/ICCDistDespatchHistoryRepository';
import {
  CCDistDespatchHistoryItem,
  CCDistDespatchHistoryResponse,
} from '../../../../domain/entities/SakshamCCDistributor/CCDistDespatchHistoryResponse.entities';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import DealerSectionHeader from '../Components/SakshamInvoiceHistory/DealerSectionHeader';
import DespatchHistoryItem from '../Components/CCDistDespatchHistory/DespatchHistoryItem';
import InvoiceHistoryShimmer from '../Components/SakshamInvoiceHistory/InvoiceHistoryShimmer';
import { MappingGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/MappingGetListUseCase';
import { IMappingGetListParams } from '../../../../domain/repositories/ICCDistDespatchHistoryRepository';
import { CCDistMappingListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { groupBy } from '../../../utils/groupBy';

const CCDistDespatchHistory = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [dealerList, setDealerList] = useState<CCDistMappingListItem[]>([]);
  const [selectedDealer, setSelectedDealer] = useState<any>(null);
  const [isDealerLoading, setIsDealerLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ccDistDespatchHistoryRepository = new CCDistDespatchHistoryRepository();
  const despatchGetHistoryUseCase = new DespatchGetHistoryUseCase(
    ccDistDespatchHistoryRepository,
  );
  const mappingGetListUseCase = new MappingGetListUseCase(
    ccDistDespatchHistoryRepository,
  );
  const [despatchHistory, setDespatchHistory] =
    useState<CCDistDespatchHistoryResponse | null>(null);
  const [groupedDespatchList, setGroupedDespatchList] = useState<any[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const invoiceList = [
    { lov_code: 'dist', lov_value: 'From My Godown' },
    { lov_code: 'berger', lov_value: 'From Berger' },
  ];
  const [invoiceTypeList, setInvoiceTypeList] = useState<any[]>(invoiceList);
  const [selectedInvoiceType, setSelectedInvoiceType] = useState<any>(null);

  // Create a flattened array for search functionality
  const flattenedDespatchData = React.useMemo(() => {
    const flattened = [];
    for (const item of groupedDespatchList) {
      const { dealerKey, despatchData } = item;
      for (const despatch of despatchData) {
        flattened.push({
          dealerKey,
          despatch,
          searchText:
            `${dealerKey} ${despatch.ih_invoice_display_id} ${despatch.inv_date}`.toLowerCase(),
        });
      }
    }
    return flattened;
  }, [groupedDespatchList]);

  const {
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
    searchQuery,
    setSearchQuery,
    resetSearch,
  } = useSearchAndLoadMore(flattenedDespatchData, ['searchText'], {
    itemsPerPage: 10,
    initialPage: 1,
    onlyLoadMore: false,
  });

  // Group the filtered data back by dealer
  const groupedFilteredData = React.useMemo(() => {
    if (!searchQuery.trim()) {
      return groupedDespatchList;
    }
    const grouped: { [key: string]: any[] } = {};
    for (const item of loadMoreData) {
      const { dealerKey, despatch } = item;
      if (!grouped[dealerKey]) {
        grouped[dealerKey] = [];
      }
      grouped[dealerKey].push(despatch);
    }
    return Object.entries(grouped).map(([dealerKey, despatchData]) => ({
      dealerKey,
      despatchData,
    }));
  }, [loadMoreData, searchQuery, groupedDespatchList]);

  useFocusEffect(
    useCallback(() => {
      GetMappedDealerList();
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setGroupedDespatchList([]);
        resetLoadMore();
        resetSearch();
        setDespatchHistory(null);
        setGroupedDespatchList([]);
        setSelectedDealer(null);
        resetSearch();
        setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
      };
    }, []),
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedDealer(null);
    setDespatchHistory(null);
    setGroupedDespatchList([]);
    resetSearch();
    setIsLoading(false);
    setIsApiCall(false);
  };

  const handleSearch = () => {
    GetDespatchHistory();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const GetMappedDealerList = async () => {
    try {
      setIsDealerLoading(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IMappingGetListParams = {
        DealerCode: userDetails.default_dlr_code,
        Keyword: '',
      };
      const res = await mappingGetListUseCase.execute(params);
      if (res && res.MappingList) {
        setDealerList(res.MappingList);
      }
    } catch (error) {
      console.log('Error fetching dealer list:', error);
    } finally {
      setIsDealerLoading(false);
    }
  };

  const GetDespatchHistory = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IDespatchGetHistoryParams = {
        dist_code: userDetails.default_dlr_code,
        fdate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        tdate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        url: '',
        sd_id: selectedDealer?.sd_id || '',
        inv_type: selectedInvoiceType?.lov_code || '',
      };
      const res: CCDistDespatchHistoryResponse =
        await despatchGetHistoryUseCase.execute(params);
      if (
        !res ||
        !res.DespatchHistoryList ||
        res.DespatchHistoryList.length === 0
      ) {
        setDespatchHistory(null);
        setGroupedDespatchList([]);
        resetSearch();
        return;
      }
      // Group by dealer name
      const groupedData = groupBy(res.DespatchHistoryList, 'dlr_dealer_name');
      setDespatchHistory(res);
      const groupedArray = Object.entries(groupedData).map(
        ([dealerKey, despatchData]) => ({
          dealerKey,
          despatchData,
        }),
      );
      setGroupedDespatchList(groupedArray);
      resetSearch();
    } catch (error) {
      setDespatchHistory(null);
      setGroupedDespatchList([]);
      resetSearch();
    } finally {
      setIsLoading(false);
    }
  };

  const goToDespatchDetails = (
    dealerKey: string,
    despatch: CCDistDespatchHistoryItem,
  ) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistDespatchHistoryDetails,
      params: {
        dealerKey: dealerKey,
        despatch: despatch,
      },
    });
  };

  const renderDespatchItem = ({ item }: { item: any }) => {
    const { dealerKey, despatchData } = item;
    return (
      <View style={styles.dealerSection}>
        <DealerSectionHeader dealerKey={dealerKey} />
        {despatchData.map(
          (despatch: CCDistDespatchHistoryItem, index: number) => (
            <DespatchHistoryItem
              key={`${despatch.IhInvoiceId}-${index}`}
              despatch={despatch}
              index={index}
              onNavigate={() => goToDespatchDetails(dealerKey, despatch)}
            />
          ),
        )}
      </View>
    );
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
      id: 'Retailer',
      width: 'full' as const,
      component: (
        <CustomDropdown
          label="Retailer"
          dataList={dealerList}
          selectedValue={selectedDealer}
          setSelectedValue={setSelectedDealer}
          lovValue={'sd_name'}
          requiredStar={false}
          showLoaderContent={isDealerLoading}
          readOnly={isDealerLoading}
        />
      ),
    },
    {
      id: 'Invoice Type',
      width: 'full' as const,
      component: (
        <CustomDropdown
          label="Invoice Type"
          dataList={invoiceTypeList}
          selectedValue={selectedInvoiceType}
          setSelectedValue={setSelectedInvoiceType}
          lovValue={'lov_value'}
          requiredStar={false}
          showLoaderContent={false}
          readOnly={false}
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
        fontSize={12}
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
        fontSize={12}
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
  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Despatch History'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        onSearch={handleLocalSearch}
        searchValue={searchQuery}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={{ marginHorizontal: 10, marginTop: 10 }}>
            <CustomShimmerEffect
              count={1}
              height={120}
              borderRadius={12}
              customComponent={<InvoiceHistoryShimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={groupedFilteredData}
            renderItem={renderDespatchItem}
            keyExtractor={(item, idx) => item.dealerKey || idx.toString()}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<InvoiceHistoryShimmer />}
            shimmerCount={1}
            shimmerHeight={350}
            shimmerBorderRadius={12}
            isApiCall={isApiCall || !!searchQuery}
            hasMore={searchQuery.trim() ? hasMore : false}
            onEndReached={searchQuery.trim() ? loadMore : undefined}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  contentContainer: {
    flex: 1,
    marginTop: 0,
  },
  scrollContent: {
    padding: 10,
  },
  dealerSection: {
    marginBottom: 20,
  },
});

export default CCDistDespatchHistory;
