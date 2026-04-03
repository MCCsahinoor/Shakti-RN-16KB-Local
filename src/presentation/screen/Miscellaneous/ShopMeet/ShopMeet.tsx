import { StyleSheet, View } from 'react-native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { useCallback, useState } from 'react';
import React from 'react';
import moment from 'moment';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { AppDispatch, RootState } from '../../../store';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { ShopMeetRepository } from '../../../../infrastructure/repositories/ShopMeet/ShopMeetRepository';
import { GetMeetTypeUseCase } from '../../../../domain/useCases/ShopMeet/GetMeetTypeUseCase';
import { GetDgMeetListUseCase } from '../../../../domain/useCases/ShopMeet/GetDgMeetListUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { MeetLovItem } from '../../../../domain/entities/ShopMeet/MeetLovResponse.entities';
import { IGetDGMeetListParams } from '../../../../domain/repositories/IShopMeetRepository';
import { DGMeetListItem } from '../../../../domain/entities/ShopMeet/DGMeetListResponse.entities';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ShopMeetItem from './Components/ShopMeetItem';
import ShopMeetItemShimmer from './Components/ShopMeetItemShimmer';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const ShopMeet = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [meetTypeList, setMeetTypeList] = useState<MeetLovItem[]>([]);
  const [selectedType, setSelectedType] = useState<MeetLovItem | null>(null);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [shopMeetList, setShopMeetList] = useState<DGMeetListItem[]>([]);
  const shopMeetRepository = new ShopMeetRepository();
  const getMeetTypeUseCase = new GetMeetTypeUseCase(shopMeetRepository);
  const getDgMeetListUseCase = new GetDgMeetListUseCase(shopMeetRepository);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    shopMeetList,
    [],
    { itemsPerPage: 5, initialPage: 1 },
  );

  useFocusEffect(
    useCallback(() => {
      getMeetType();
      getShopMeetList();
      return () => {
        setIsApiCall(false);
        setShopMeetList([]);
        resetLoadMore();
      };
    }, []),
  );

  const getMeetType = async () => {
    try {
      setIsTypeLoading(true);
      const response = await getMeetTypeUseCase.execute();
      if (response.MeetLovList.length > 0) {
        setMeetTypeList(response.MeetLovList);
      } else {
        setMeetTypeList([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsTypeLoading(false);
    }
  };

  const getShopMeetList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const params: IGetDGMeetListParams = {
        MeetType: selectedType?.LovCode || '',
        FrmDt: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        ToDt: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      };
      const response = await getDgMeetListUseCase.execute(params);
      if (response.DGMeetList.length > 0) {
        setShopMeetList(response.DGMeetList);
      } else {
        setShopMeetList([]);
      }
      resetLoadMore();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSelectedType(null);
    setShopMeetList([]);
    setIsApiCall(false);
    resetLoadMore();
  };

  const handleSearch = () => {
    getShopMeetList();
  };

  const handleItemPress = (item: DGMeetListItem) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ShopMeetDetails,
      params: { meetItem: item },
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
      id: 'type',
      width: 'full',
      component: (
        <CustomDropdown
          label="Type"
          dataList={meetTypeList}
          selectedValue={selectedType}
          setSelectedValue={setSelectedType}
          lovValue={'LovValue'}
          requiredStar={false}
          showLoaderContent={isTypeLoading}
          readOnly={isTypeLoading}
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

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Shop/Painter Meets'}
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

      {/* Shop Meet List */}
      {isLoading ? (
        <View style={{ marginHorizontal: 10, marginTop: 10 }}>
          <CustomShimmerEffect
            count={3}
            customComponent={<ShopMeetItemShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <ShopMeetItem item={item} onPress={handleItemPress} />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          shimmerComponent={<ShopMeetItemShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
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
});

export default ShopMeet;
