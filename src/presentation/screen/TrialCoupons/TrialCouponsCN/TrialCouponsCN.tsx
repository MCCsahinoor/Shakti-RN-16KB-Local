import {Text, TouchableOpacity, View} from 'react-native';
import {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';
import {StyleSheet} from 'react-native';
import {AppDispatch, RootState} from '../../../store';
import {CNListData} from '../../../../domain/entities/TrialCoupons/TrialCouponsCN/CNListData';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {TrialCouponsRepository} from '../../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {CNListUseCase} from '../../../../domain/useCases/TrialCoupons/CNList.UseCase';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {I_CN_List_Request} from '../../../../domain/repositories/ITrialCoupons';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import TrialCouponsCNShimmer from '../Components/TrialCouponsCNShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomCards from '../../../components/CustomCards';
import {Colors, Fonts} from '../../../theme/theme';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

const TrialCouponsCN: React.FC<any> = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [cNList, setcNList] = useState<CNListData[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const {setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore(cNList, ['doc_ref_no', 'cn_id'], {
      itemsPerPage: 10,
      initialPage: 1,
    });

  const authRepository = new AuthRepository();
  const cNListRepository = new TrialCouponsRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const cNListUseCase = new CNListUseCase(cNListRepository);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };
  const onSelectDateRange = (from: string, to: string) => {
    setIsLoading(true);
    setFromDate(from);
    setToDate(to);
    GetCNList(from, to);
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

  useFocusEffect(
    useCallback(() => {
      GetCNList();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setcNList([]);
        resetLoadMore();
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
      };
    }, [selectedDate]),
  );

  const GetCNList = async (from?: string, to?: string) => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      const params: I_CN_List_Request = {
        Dlr_Code: userDetails.default_dlr_code,
        frm_dt: moment(from || fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_dt: moment(to || toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const cNList = await cNListUseCase.execute(params);
      setcNList(cNList.data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleItemPress = (cNId: any) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.TrialCouponsCNDetails,
      params: {
        cNId,
        fromDate,
        toDate,
      },
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        headerTitle={'Trial Coupons CN'}
        navigation={navigation}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={9}
            customComponent={<TrialCouponsCNShimmer />}
            height={70}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <View style={{marginBottom: 10}}>
              <CustomCards>
                <View style={styles.cardContent}>
                  <View>
                    <Text style={styles.value}>{item.DocAndDate}</Text>
                    <Text style={styles.amount}>
                      ₹{formatIndianCurrency(item.Amt)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.iconButton}
                    onPress={() => handleItemPress(item.CnId)}>
                    <Ionicons
                      name="arrow-redo-outline"
                      size={15}
                      color={Colors.primary_shades_bg_3}
                    />
                  </TouchableOpacity>
                </View>
              </CustomCards>
            </View>
          )}
          keyExtractor={item => item.CnId.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<TrialCouponsCNShimmer />}
          shimmerHeight={70}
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
    padding: 10,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  cardTextContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: Colors.color_dark_gray,
    marginBottom: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
  },
  amount: {
    fontSize: 14,
    color: Colors.GreenColor,
    paddingTop: 2,
    fontFamily: Fonts.PoppinsMedium,
  },
  iconButton: {
    marginLeft: 12,
    padding: 5,
    borderRadius: 50,
    backgroundColor: '#f0f4ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TrialCouponsCN;
