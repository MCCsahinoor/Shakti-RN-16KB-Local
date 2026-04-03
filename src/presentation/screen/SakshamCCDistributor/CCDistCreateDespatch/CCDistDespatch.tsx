import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import React, { useCallback, useState } from 'react';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { Colors } from '../../../theme/theme';
import { RootState } from '../../../store/rootReducer';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../store';
import moment from 'moment';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { CCDistCreateDespatchRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistCreateDespatchRepository';
import { DespatchGetListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DespatchGetListUseCase';
import { IDespatchGetListParams } from '../../../../domain/repositories/ICCDistCreateDespatchRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { useFocusEffect } from '@react-navigation/native';
import DealerSectionHeader from '../Components/SakshamInvoiceHistory/DealerSectionHeader';
import DespatchListItem from '../Components/CCDistCreateDespatch/DespatchListItem';
import InvoiceHistoryShimmer from '../Components/SakshamInvoiceHistory/InvoiceHistoryShimmer';
import CustomFlatList from '../../../components/CustomFlatList';
import DespatchListShimmer from '../Components/CCDistCreateDespatch/DespatchListShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { groupBy } from '../../../utils/groupBy';

const CCDistDespatch = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [despatchList, setDespatchList] = useState<any[]>([]);
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [groupedDespatchList, setGroupedDespatchList] = useState<any[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);

  // Create a flattened array for search functionality
  const flattenedDespatchData = React.useMemo(() => {
    const flattened: any[] = [];
    for (const item of groupedDespatchList) {
      const { dealerKey, despatchData } = item;
      for (const despatch of despatchData) {
        flattened.push({
          dealerKey,
          despatch,
          searchText: `${dealerKey} ${despatch.ih_invoice_display_id || despatch.IhInvoiceDisplayId
            } ${despatch.inv_date || despatch.InvDate}`.toLowerCase(),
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

  const ccDistCreateDespatchRepository = new CCDistCreateDespatchRepository();
  const despatchGetListUseCase = new DespatchGetListUseCase(
    ccDistCreateDespatchRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setGroupedDespatchList([]);
        resetLoadMore();
        resetSearch();
        setDespatchList([]);
        setGroupedDespatchList([]);
        setSearchQuery('');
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
    setSearchQuery('');
    resetLoadMore();
    setGroupedDespatchList([]);
    setDespatchList([]);
  };

  const handleSearch = () => {
    DespatchGetList();
  };

  const DespatchGetList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IDespatchGetListParams = {
        fdate: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        tdate: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        dist_code: userDetails.default_dlr_code,
        url: '',
      };
      const response = await despatchGetListUseCase.execute(params);
      const list = response.DespatchList || [];
      setDespatchList(list);
      // Group by dealer name
      const groupedData = groupBy(list, 'dlr_dealer_name');
      const groupedArray = Object.entries(groupedData).map(
        ([dealerKey, despatchData]) => ({
          dealerKey,
          despatchData,
        }),
      );
      setGroupedDespatchList(groupedArray);
      resetSearch();
    } catch (error) {
      console.log(error);
      setGroupedDespatchList([]);
      resetSearch();
    } finally {
      setIsLoading(false);
    }
  };

  const goToDespatchDetails = (dealerKey: string, despatch: any) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistDespatchDetails,
      params: {
        dealerKey: dealerKey,
        despatch: despatch,
      },
    });
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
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

  const renderDespatchItem = ({ item }: { item: any }) => {
    const { dealerKey, despatchData } = item;
    return (
      <View style={styles.dealerSection}>
        <DealerSectionHeader dealerKey={dealerKey} />
        {despatchData.map((despatch: any, index: number) => (
          <DespatchListItem
            key={`${despatch.ih_invoice_display_id || despatch.IhInvoiceDisplayId
              }-${index}`}
            despatch={despatch}
            index={index}
            onNavigate={() => goToDespatchDetails(dealerKey, despatch)}
          />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Despatch List'}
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
            <DespatchListShimmer />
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

export default CCDistDespatch;
