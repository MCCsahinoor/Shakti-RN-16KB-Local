import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { GetRetailerListVr1UseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetRetailerListVr1UseCase';
import { SakshamRetailerStockRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamRetailerStockRepository';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { IGetRetailerListVr1Params } from '../../../../domain/repositories/ISakshamRetailerStockRepository';
import { RetailerStockItem as RetailerStockItemEntity } from '../../../../domain/entities/SakshamCCDistributor/RetailerStockItem.entities';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import RetailerStockItem from '../Components/SakshamRetailerStock/RetailerStockItem';
import RetailerStockShimmer from '../Components/SakshamRetailerStock/RetailerStockShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const SakshamRetailerStock = ({ navigation }: { navigation: any }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [retailerList, setRetailerList] = useState<RetailerStockItemEntity[]>(
    [],
  );
  const sakshamRetailerStockRepository = new SakshamRetailerStockRepository();
  const getRetailerListVr1UseCase = new GetRetailerListVr1UseCase(
    sakshamRetailerStockRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    retailerList,
    [],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      getRetailerListVr1();
      return () => {
        setIsApiCall(false);
        setRetailerList([]);
        resetLoadMore();
      };
    }, []),
  );

  const getRetailerListVr1 = async () => {
    try {
      setIsLoading(true);
      setRetailerList([]);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      let params: IGetRetailerListVr1Params = {
        Dlr_Code: userDetails.default_dlr_code,
      };
      const response = await getRetailerListVr1UseCase.execute(params);
      console.log('response ==>', response);
      setIsApiCall(true);
      if (response?.RetailerList?.length > 0) {
        setRetailerList(response.RetailerList);
      } else {
        setRetailerList([]);
      }
    } catch (error) {
      console.log(error);
      setRetailerList([]);
    } finally {
      setIsLoading(false);
    }
  };

  const goToEntryDetails = (item: RetailerStockItemEntity) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamRetailerStockDetails,
      params: {
        retailerInfo: item,
      },
    });
  };

  const renderRetailerItem = ({ item }: { item: RetailerStockItemEntity }) => (
    <RetailerStockItem item={item} onPress={goToEntryDetails} />
  );

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Stock Entry Retailer List'}
        borderRadius={10}
      />
      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={styles.listContainer}>
            <CustomShimmerEffect
              customComponent={<RetailerStockShimmer />}
              count={5}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={renderRetailerItem}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            isApiCall={isApiCall}
            hasMore={hasMore}
            onEndReached={loadMore}
            showShimmer={true}
            shimmerComponent={<RetailerStockShimmer />}
            shimmerCount={1}
            shimmerHeight={120}
            shimmerBorderRadius={8}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
  listContainer: {
    padding: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default SakshamRetailerStock;
