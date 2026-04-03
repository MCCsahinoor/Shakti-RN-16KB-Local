import {View, Text, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import React, {useState} from 'react';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import moment from 'moment';
import {Colors, Fonts} from '../../../theme/theme';
import {SakshamOrderDashboardRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import {DashboardDistInvlvl1UseCase} from '../../../../domain/useCases/SakshamCCDistributor/DashboardDistInvlvl1UseCase';
import {IDashboardDistInvlvl1Params} from '../../../../domain/repositories/ISakshamOrderDashboardRepository';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {OrderEntryDashboardModel} from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDashboardModel.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';

import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import SakshamOrderDashboardShimmer from '../Components/SakshamOrderDashboard/SakshamOrderDashboardShimmer';
import SakshamOrderDashboardLvl1Card from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl1Card';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

const SakshamOrderDashboardLvl1 = ({navigation}: {navigation: any}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'd').format('DD-MM-YYYY'),
  );
  const [dashboardDistInvlvl1, setDashboardDistInvlvl1] = useState<
    OrderEntryDashboardModel[]
  >([]);
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const sakshamOrderDashboardRepository = new SakshamOrderDashboardRepository();
  const dashboardDistInvlvl1UseCase = new DashboardDistInvlvl1UseCase(
    sakshamOrderDashboardRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    dashboardDistInvlvl1,
    [],
    {
      itemsPerPage: 5,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().subtract(7, 'd').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    resetLoadMore();
    setDashboardDistInvlvl1([]);
    setIsApiCall(false);
    setIsLoading(false);
  };

  const handleSearch = () => {
    getDashboardDistInvlvl1();
  };

  const getDashboardDistInvlvl1 = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      console.log(userDetails);
      const params: IDashboardDistInvlvl1Params = {
        dist_code: userDetails.default_dlr_code,
        fdate: fromDate,
        tdate: toDate,
      };
      const response = await dashboardDistInvlvl1UseCase.execute(params);
      if (response.DashboardList.length > 0) {
        setDashboardDistInvlvl1(response.DashboardList);
      } else {
        setDashboardDistInvlvl1([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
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

  const handleCardPress = (item: OrderEntryDashboardModel) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl2,
      params: {
        level1Info: item,
        fromDate,
        toDate,
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Order Dashboard'}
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
      <View style={{flex: 1, marginTop: 10}}>
        {isLoading ? (
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <CustomShimmerEffect
              count={2}
              customComponent={<SakshamOrderDashboardShimmer />}
              height={120}
              borderRadius={12}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({item}) => (
              <SakshamOrderDashboardLvl1Card
                item={item}
                onPress={handleCardPress}
              />
            )}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={{padding: 10}}
            showsVerticalScrollIndicator={true}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={<SakshamOrderDashboardShimmer />}
            shimmerHeight={120}
            shimmerWidth="100%"
            shimmerBorderRadius={12}
            shimmerCount={1}
            isApiCall={isApiCall}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    marginBottom: 16,
  },
  cardBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 8,
  },
  touchableCard: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  premiumCardContent: {
    borderRadius: 12,
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 8,
    minHeight: 120,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  gridCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginHorizontal: 3,
    paddingVertical: 8,
    paddingHorizontal: 2,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.03,
    shadowRadius: 2,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  totalBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  invoiceBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  bergerBox: {
    backgroundColor: Colors.color_yellow + '15',
    borderColor: Colors.color_yellow,
  },
  selfBox: {
    backgroundColor: Colors.color_purple + '15',
    borderColor: Colors.color_purple,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  rupeeIcon: {
    marginRight: 2,
    marginTop: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 0,
  },
  label: {
    fontSize: 11,
    color: Colors.textColor,
    opacity: 0.9,
    marginTop: 4,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  arrowIconContainer: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    zIndex: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  arrowIconBackground: {
    backgroundColor: Colors.full_white,
    borderRadius: 18,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {},
});

export default SakshamOrderDashboardLvl1;
