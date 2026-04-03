import React, {useCallback, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomFilters from '../../../components/CustomFilters';
import {useDispatch} from 'react-redux';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {AppDispatch} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import {BookingWiseCN85UseCase} from '../../../../domain/useCases/CN85/BookingWiseCN85UseCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {CN85Repository} from '../../../../infrastructure/repositories/CN85/CN85Repository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import BookingWiseCN85Item from '../Components/CN85/BookingWiseCN85Item';
import CustomFlatList from '../../../components/CustomFlatList';
import BookingWiseCN85Shimmer from '../Components/CN85/BookingWiseCN85Shimmer';
import {Colors} from '../../../theme/theme';

const BookingWiseCN85 = ({navigation, route}: any) => {
  const CN85DistributorItem = route.params.CN85DistributorItem;
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [bookingWiseCN85List, setBookingWiseCN85List] = useState<any[]>([]);
  const cn85Repository = new CN85Repository();
  const bookingWiseCN85UseCase = new BookingWiseCN85UseCase(cn85Repository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    bookingWiseCN85List,
    ['target_Period', 'Status', 'single_volume_type', 'dual_volume_type'],
    {
      itemsPerPage: 5,
      initialPage: 1,
    },
  );

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  useFocusEffect(
    useCallback(() => {
      getBookingWiseCN85List();
      return () => {
        setIsApiCall(false);
        setBookingWiseCN85List([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const getBookingWiseCN85List = async () => {
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsLoading(false);
      return;
    }
    try {
      const bookingWiseCN85List = await bookingWiseCN85UseCase.execute({
        dlrCode: userDetails?.default_dlr_code,
        FromDate: CN85DistributorItem?.cnbvd_from_date,
        ToDate: CN85DistributorItem?.cnbvd_to_date,
      });
      setIsApiCall(true);
      setBookingWiseCN85List(bookingWiseCN85List?.result);
      console.log('bookingWiseCN85List ===> ', bookingWiseCN85List);
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
      console.log('error ===> ', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Booking Wise CN85'}
      />
      {bookingWiseCN85List.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          searchValue={searchQuery}
        />
      )}
      <View style={{marginHorizontal: 14, marginTop: 10}}>
        {isLoading ? (
          <CustomShimmerEffect
            count={2}
            customComponent={<BookingWiseCN85Shimmer />}
            height={350}
            width="100%"
            borderRadius={10}
          />
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({item}) => <BookingWiseCN85Item item={item} />}
            onEndReached={loadMore}
            isApiCall={isApiCall}
            hasMore={hasMore}
            showShimmer={true}
            onEndReachedThreshold={0.2}
            shimmerComponent={<BookingWiseCN85Shimmer />}
            shimmerHeight={350}
            shimmerWidth="100%"
            shimmerBorderRadius={10}
            shimmerCount={1}
            contentContainerStyle={{paddingBottom: 200}}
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
  listContainer: {
    padding: 16,
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});

export default BookingWiseCN85;
