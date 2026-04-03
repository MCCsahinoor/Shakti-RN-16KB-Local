import React, {useCallback, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import moment from 'moment';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import {Colors} from '../../../theme/theme';
import {RootState, AppDispatch} from '../../../store';
import {toggleFilter, setFilter} from '../../../store/reducers/filterSlice';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import EValueCNShimmer from '../Components/EValueCNShimmer';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {EValRepository} from '../../../../infrastructure/repositories/E-Val/EValRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {CNListVrUseCase} from '../../../../domain/useCases/E-Val/E-Value_CN/CNListVr.UseCase';
import {I_CN_List_Vr_Request} from '../../../../domain/repositories/IEValRepository';
import {CNListVrDataProps} from '../../../../domain/entities/E-Val/E-Value_CN/CNListVrData';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import EValueCNCard from '../Components/EValueCNCard';
import {CommonToastModel} from '../../../utils/ToastMessageModel';

const EValueCN = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const today = moment().format('DD-MM-YYYY');
  const [data, setData] = useState<CNListVrDataProps[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [fromDate, setFromDate] = useState(today);
  const [toDate, setToDate] = useState(today);
  const authRepo = new AuthRepository();
  const evalRepo = new EValRepository();
  const getUserDetails = new GetUserDetailsUseCase(authRepo);
  const getCNListVr = new CNListVrUseCase(evalRepo);
  const {loadMoreData, setSearchQuery, loadMore, hasMore, resetLoadMore} =
    useSearchAndLoadMore(data, ['doc_ref_no'], {
      itemsPerPage: 10,
      initialPage: 1,
    });
  const handleDateApply = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };
  const fetchData = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const user = await getUserDetails.execute();
      if (!user) return;

      const params: I_CN_List_Vr_Request = {
        frm_dt: fromDate
          ? moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD')
          : '',
        to_dt: toDate ? moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD') : '',
        Dlr_Code: user.default_dlr_code,
      };
      const response = await getCNListVr.execute(params);
      setData(response.data || []);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      fetchData();
      return () => {
        setIsApiCall(false);
        setData([]);
        resetLoadMore();
      };
    }, [fromDate, toDate]),
  );
  const filterItems: IFilterItem[] = [
    {
      id: 'date-range',
      width: 'full',
      component: (
        <CustomDateRangePicker
          label="Date Range"
          selectedFromDate={fromDate}
          selectedToDate={toDate}
          onSelectDateRange={handleDateApply}
          isVisible={datePickerVisible}
          setIsVisible={setDatePickerVisible}
          required={false}
          defaultDateGap={7}
        />
      ),
    },
  ];
  const renderItem = ({item}: {item: CNListVrDataProps}) => (
    <EValueCNCard
      CNListVrData={[item]}
      navigation={navigation}
      rtlrInfo={{}}
      styles={styles}
      fromDate={fromDate}
      toDate={toDate}
    />
  );
  const handleReset = () => {
    const todayDate = moment().format('DD-MM-YYYY');
    setFromDate(todayDate);
    setToDate(todayDate);
    setDatePickerVisible(false);
    setData([]);
  };
  const handleSearch = async () => {
    setIsLoading(true);
    await fetchData();
    setIsLoading(false);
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
  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle="E-Value CN"
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        actionButtons={actionButtons}
        onSearch={setSearchQuery}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{marginHorizontal: 14, marginTop: 10}}>
          <CustomShimmerEffect
            count={6}
            customComponent={<EValueCNShimmer />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={renderItem}
          keyExtractor={item => item.cn_id.toString()}
          contentContainerStyle={{padding: 10}}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<EValueCNShimmer />}
          shimmerHeight={80}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  noDataContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  noDataText: {
    fontSize: 16,
    color: '#999',
  },
});

export default EValueCN;
