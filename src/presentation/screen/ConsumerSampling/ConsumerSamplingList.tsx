import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ConsumerSamplingRepository } from '../../../infrastructure/repositories/ConsumerSampling/ConsumerSampling.repository';
import { ConsumerSamplingListUseCase } from '../../../domain/useCases/ConsumerSampling/ConsumerSamplingList.useCase';
import { IConsumerSamplingListCredentials } from '../../../domain/repositories/IConsumerSamplingRepository';
import { Colors } from '../../theme/theme';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomFilters, { IFilterItem } from '../../components/CustomFilters';
import { useSearchAndLoadMore } from '../../hooks/useSearchAndLoadMore';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../store';
import { RootState } from '../../store/rootReducer';
import { toggleFilter } from '../../store/reducers/filterSlice';
import CustomFlatList from '../../components/CustomFlatList';
import ConsumerSamplingListItems from './Components/ConsumerSamplingListItems';
import { ConsumerSamplingEntity } from '../../../domain/entities/ConsumerSampling/ConsumerSampling.entities';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import ListShimmer from './Components/loader';
import CustomDateRangePicker from '../../components/AllInputs/CustomDateRangePicker';
import moment from 'moment';

const consumerSamplingListUseCase = new ConsumerSamplingListUseCase(
  new ConsumerSamplingRepository(),
);
interface ConsumerSamplingListProps {
  navigation: any;
}
const ConsumerSamplingList: React.FC<ConsumerSamplingListProps> = ({
  navigation,
}) => {
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [consumerSamplingListData, setConsumerSamplingListData] = useState<
    ConsumerSamplingEntity[]
  >([]);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isListLoading, setIsListLoading] = useState(true);
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const { setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } =
    useSearchAndLoadMore(
      consumerSamplingListData,
      ['display_id', 'dealer_name', 'dealer_code'],
      {
        itemsPerPage: 10,
        initialPage: 1,
      },
    );
  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
    console.log('from', from, 'to', to);
    getConsumerSamplingList();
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

  useEffect(() => {
    if (userDetailsData && userDetailsData.default_dlr_code) {
      getConsumerSamplingList();
    }
  }, [userDetailsData]);

  const getConsumerSamplingList = async () => {
    setIsListLoading(true);
    try {
      const data: IConsumerSamplingListCredentials = {
        dealerCode: userDetailsData.default_dlr_code,
        fromDate: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        toDate: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        // fromDate: '02-02-2025',
        // toDate: '07-02-2025',
      };
      const res = await consumerSamplingListUseCase.execute(data);
      setConsumerSamplingListData(res || []);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      return null;
    } finally {
      setIsListLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <React.Fragment>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Consumer Sampling List'}
        borderRadius={10}
      />
      <View style={styles.container}>
        {/* {consumerSamplingListData.length > 0 && ( */}
        <CustomFilters
          filterItems={filterItems}
          showOnlyLocalSearch={false}
          showLocalSearch={true}
          disableLocalSearch={consumerSamplingListData.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
        />
        {/* )} */}
        {isListLoading ? (
          <View style={{ padding: 10 }}>
            <CustomShimmerEffect
              count={3}
              customComponent={<ListShimmer />}
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : (
          <View
            style={{
              padding: 10,
            }}>
            <CustomFlatList
              data={loadMoreData}
              contentContainerStyle={{ paddingBottom: 150 }}
              renderItem={({ item }) => (
                <ConsumerSamplingListItems
                  item={item}
                  navigation={navigation}
                />
              )}
              onEndReached={loadMore}
              isApiCall={!isListLoading}
              hasMore={hasMore}
              showShimmer={true}
              shimmerComponent={<ListShimmer />}
              shimmerHeight={350}
              shimmerWidth="100%"
              shimmerBorderRadius={8}
              shimmerCount={1}
            />
          </View>
        )}
      </View>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default ConsumerSamplingList;
