import React, {useCallback, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {DeliveryLocationRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/DeliveryLocationRepository';
import {DealerWiseBillToListUseCase} from '../../../../domain/useCases/AccountsWithBerger/DealerWiseBillToListUseCase';
import {useFocusEffect} from '@react-navigation/native';
import {IDealerWiseBillItem} from '../../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomFilters from '../../../components/CustomFilters';
import {useDispatch} from 'react-redux';
import {useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {RootState} from '../../../store/rootReducer';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import DeliveryLocationBillToItem from '../Components/DeliveryLocation/DeliveryLocationBillToItem';
import DeliveryLocationShimmerItem from '../Components/DeliveryLocation/DeliveryLocationShimmerItem';

const DeliveryLocation = ({navigation}: {navigation: any}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [billToList, setBillToList] = useState<IDealerWiseBillItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);

  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(billToList, ['CustometType', 'dlr_bill_to'], {
    itemsPerPage: 10,
    initialPage: 1,
  });

  const deliveryLocationRepository = new DeliveryLocationRepository();
  const dealerWiseBillToListUseCase = new DealerWiseBillToListUseCase(
    deliveryLocationRepository,
  );

  useFocusEffect(
    useCallback(() => {
      getDealerWiseBillToList();
      return () => {
        setIsApiCall(false);
        setBillToList([]);
        resetLoadMore();
        resetSearch();
        dispatch(setFilter({isOpen: false}));
      };
    }, []),
  );

  const getDealerWiseBillToList = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const response = await dealerWiseBillToListUseCase.execute();
      if (response.isValid) {
        setBillToList(response.result);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBillToPress = (item: IDealerWiseBillItem) => {
    navigation.push('MainStack', {
      screen: 'DeliveryLocationDetails',
      params: {dealerInfo: item},
    });
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Delivery Location'}
        borderRadius={10}
      />
      <CustomFilters
        showLocalSearch={true}
        showOnlyLocalSearch={true}
        disableLocalSearch={billToList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Bill To"
        searchValue={searchQuery}
      />
      {isLoading ? (
        <View style={styles.shimmerWrapper}>
          <CustomShimmerEffect
            count={9}
            customComponent={<DeliveryLocationShimmerItem />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <DeliveryLocationBillToItem
              item={item}
              onPress={handleBillToPress}
            />
          )}
          keyExtractor={item => item.dlr_bill_to}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<DeliveryLocationShimmerItem />}
          shimmerHeight={80}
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
  shimmerWrapper: {
    marginHorizontal: 14,
    marginTop: 10,
  },
});

export default DeliveryLocation;
