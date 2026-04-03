import React, {useCallback, useState} from 'react';
import {View, StyleSheet, Dimensions, ActivityIndicator} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters from '../../../components/CustomFilters';
import {Colors} from '../../../theme/theme';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {CN85UseCase} from '../../../../domain/useCases/CN85/CN85UseCase';
import {CN85Repository} from '../../../../infrastructure/repositories/CN85/CN85Repository';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {useFocusEffect} from '@react-navigation/native';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import NoDataFound from '../../../components/NoDataFound';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CN85DistributorItem from '../Components/CN85/CN85DistributorItem';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import CN85DistributorShimmer from '../Components/CN85/CN85DistributorShimmer';
import CustomFlatList from '../../../components/CustomFlatList';

const CN85 = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [distributorCN85List, setDistributorCN85List] = useState<any[]>([]);
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const cn85Repository = new CN85Repository();
  const cn85UseCase = new CN85UseCase(cn85Repository);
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
    distributorCN85List,
    ['target_Period', 'Status', 'single_volume_type', 'dual_volume_type'],
    {
      itemsPerPage: 5,
      initialPage: 1,
    },
  );

  const getDistributorCN85List = async () => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      setIsLoading(true);
      setDistributorCN85List([]);
      const distributorCN85Data = await cn85UseCase.execute({
        dlrCode: userDetails.default_dlr_code,
      });
      setIsApiCall(true);
      if (distributorCN85Data.isValid) {
        setDistributorCN85List(distributorCN85Data.result);
      }
      console.log('cn85Data ===> ', distributorCN85Data);
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getDistributorCN85List();
      return () => {
        setIsApiCall(false);
        setDistributorCN85List([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const handleItemPress = (item: any) => {
    console.log('item ===> ', item);
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.BookingWiseCN85,
      params: {
        CN85DistributorItem: item,
      },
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
        headerTitle={'CN85'}
        borderRadius={10}
      />
      {distributorCN85List.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={distributorCN85List.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          searchValue={searchQuery}
        />
      )}
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={3}
            customComponent={<CN85DistributorShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <CN85DistributorItem item={item} onPress={handleItemPress} />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          isApiCall={isApiCall}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerComponent={<CN85DistributorShimmer />}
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
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});

export default CN85;
