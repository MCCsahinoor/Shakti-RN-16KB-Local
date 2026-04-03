import React, { useCallback, useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomFilters from '../../../components/CustomFilters';
import { Colors } from '../../../theme/theme';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { BillingInfoRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/BillingInfoRepository';
import { OrderEntryBillingInfoRetailerListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingInfoRetailerListUseCase';
import { OrderEntryBillingInfoValidateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryBillingInfoValidateUseCase';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import BillingInfoItem from '../Components/BillingInfo/BillingInfoItem';
import BillingInfoShimmer from '../Components/BillingInfo/BillingInfoShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const BillingInfo = ({ navigation }: { navigation: any }) => {
  const [retailerList, setRetailerList] = useState<BillingInfoRetailerItem[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);

  const billingInfoRepository = new BillingInfoRepository();
  const billingInfoRetailerListUseCase =
    new OrderEntryBillingInfoRetailerListUseCase(billingInfoRepository);
  const billingInfoValidateUseCase = new OrderEntryBillingInfoValidateUseCase(
    billingInfoRepository,
  );
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    retailerList,
    ['DealerName', 'DealerCode', 'DepotCode'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  const orderEntryBillingInfoValidate = async () => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return false;
      }

      const response = await billingInfoValidateUseCase.execute({
        dist_code: userDetails.default_dlr_code,
      });

      if (response.ValidateData && response.ValidateData.length > 0) {
        const validateItem = response.ValidateData[0];
        if (validateItem.InvoiceConfigCount > 0) {
          return true;
        } else {
          Alert.alert('Sorry!', 'Invoice Configuration not available.', [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Home'),
            },
          ]);
          return false;
        }
      } else {
        CommonToastModel('error', 'No validation data found', 3000);
        return false;
      }
    } catch (error: any) {
      console.log('Validation error:', error);
      return false;
    }
  };

  const getOrderEntryBillingInfoRetailerList = async () => {
    try {
      setIsLoading(true);
      setRetailerList([]);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }

      const response = await billingInfoRetailerListUseCase.execute({
        dist_code: userDetails.default_dlr_code,
      });

      setIsApiCall(true);
      if (response.RetailerList && response.RetailerList.length > 0) {
        setRetailerList(response.RetailerList);
        // After getting retailer list, validate billing info
        await orderEntryBillingInfoValidate();
      } else {
        setRetailerList([]);
      }
    } catch (error: any) {
      console.log('Retailer list error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getRetailerBillingDtls = (retailerData: BillingInfoRetailerItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.BillingDetails,
      params: {
        retailer_data: retailerData,
      },
    });
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  useFocusEffect(
    useCallback(() => {
      getOrderEntryBillingInfoRetailerList();
      dispatch(toggleFilter());
      return () => {
        setIsApiCall(false);
        setRetailerList([]);
        resetSearch();
        resetLoadMore();
      };
    }, []),
  );

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'List Of Retailers'}
        height={100}
      />

      {retailerList.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={retailerList.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          title="Search Retailers"
          searchValue={searchQuery}
        />
      )}

      {isLoading ? (
        <View style={{ marginHorizontal: 14, marginTop: 10 }}>
          <CustomShimmerEffect
            count={7}
            customComponent={<BillingInfoShimmer />}
            height={120}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <BillingInfoItem item={item} onPress={getRetailerBillingDtls} />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          isApiCall={isApiCall}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerComponent={<BillingInfoShimmer />}
          shimmerHeight={120}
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

export default BillingInfo;
