import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import {useCallback, useEffect, useState} from 'react';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {I_Get_Urban_Lead_Order_List_Request} from '../../../../domain/repositories/IMiscellaneousRepository';
import {MiscellaneousRepository} from '../../../../infrastructure/repositories/Miscellaneous/MiscellaneousRepository';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import {GetUrbanLeadOrderListUseCase} from '../../../../domain/useCases/Miscellaneous/UrbanOrder/GetUrbanLeadOrderList.UseCase';
import {GetUrbanLeadOrderDataProps} from '../../../../domain/entities/Miscellaneous/UrbanOrder/GetUrbanLeadOrderData';
import UrbanOrderListCard from './Components/UrbanOrderListCard';
import UrbanOrderShimmerCard from './Components/UrbanOrderShimmerCard';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import React from 'react';
import moment from 'moment';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';

const UrbanOrder = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [urbanOrderList, seturbanOrderList] = useState<
    GetUrbanLeadOrderDataProps[]
  >([]);
  const [keyword, setKeyword] = useState('');
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const miscellaneousRepository = new MiscellaneousRepository();
  const urbanOrderListUseCase = new GetUrbanLeadOrderListUseCase(
    miscellaneousRepository,
  );
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);

  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    urbanOrderList,
    ['cli_auto_id', 'cli_lead_id'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      fetchUrbanOrderList();
      return () => {
        setIsApiCall(false);
        seturbanOrderList([]);
        resetLoadMore();
      };
    }, []),
  );

  const fetchUrbanOrderList = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      const params: I_Get_Urban_Lead_Order_List_Request = {
        Dlr_Code: userDetails.default_dlr_code,
        Search_Key: keyword.trim(),
        from_dt: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_dt: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const res = await urbanOrderListUseCase.execute(params);
      seturbanOrderList(res.data ?? []);
    } catch (error: any) {
      //CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    fetchUrbanOrderList();
  };

  const handleReset = () => {
    setKeyword('');
    resetLoadMore();
    fetchUrbanOrderList();
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
    setDateRangeVisible(false);
  };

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
  const handleItemPress = (item: GetUrbanLeadOrderDataProps) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.UrbanOrderDetails,
      params: {
        selectedUrbanOrder: item,
      },
    });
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
  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Urban Order List'}
        height={100}
      />

      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      {isLoading ? (
        <View style={{marginHorizontal: 14, marginTop: 10}}>
          <CustomShimmerEffect
            count={8}
            customComponent={<UrbanOrderShimmerCard />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <UrbanOrderListCard
              data={[item]}
              onPressNext={() => handleItemPress(item)}
            />
          )}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<UrbanOrderShimmerCard />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 10,
  },
});

export default UrbanOrder;
