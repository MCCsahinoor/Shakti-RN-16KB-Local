import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { SakshamUnservicedOrderRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamUnservicedOrderRepository';
import { InvoiceUnservicedRetailersUseCase } from '../../../../domain/useCases/SakshamCCDistributor/InvoiceUnservicedRetailersUseCase';
import { OrderEntryInvoiceValidateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryInvoiceValidateUseCase';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { InvoiceUnservicedRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedRetailerListResponse.entities';
import { OrderEntryInvoiceValidateItem } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryInvoiceValidateResponse.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import RetailerStockShimmer from '../Components/SakshamRetailerStock/RetailerStockShimmer';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import UnservicedOrderRetailerItem from '../Components/SakshamUnservicedOrder/UnservicedOrderRetailerItem';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomFooter from '../../../components/CustomFooter';
import React from 'react';

const SakshamUnservicedOrderRetailers = ({ navigation }: any) => {
  const [retailers, setRetailers] = useState<InvoiceUnservicedRetailerItem[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);

  const sakshamUnservicedOrderRepository =
    new SakshamUnservicedOrderRepository();
  const invoiceUnservicedRetailersUseCase =
    new InvoiceUnservicedRetailersUseCase(sakshamUnservicedOrderRepository);
  const orderEntryInvoiceValidateUseCase = new OrderEntryInvoiceValidateUseCase(
    sakshamUnservicedOrderRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    retailers,
    ['DlrDealerName'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      fetchData();
      return () => {
        setRetailers([]);
        resetLoadMore();
      };
    }, []),
  );

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params = { dist_code: userDetails.default_dlr_code };
      const response = await invoiceUnservicedRetailersUseCase.execute(params);
      if (
        response &&
        response.RetailerList &&
        response.RetailerList.length > 0
      ) {
        setRetailers(response.RetailerList);
      } else {
        setRetailers([]);
      }
      // Validate
      await handleValidation(userDetails.default_dlr_code, userDetails.userId);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const GoToHome = () => {
    navigation.navigate('DrawerStack', {
      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
    });
  };

  const handleValidation = async (dist_code: string, userId: string) => {
    try {
      const params = { dist_code, rtlr_code: userId };
      const response = await orderEntryInvoiceValidateUseCase.execute(params);
      if (
        response &&
        response.ValidateList &&
        response.ValidateList.length > 0
      ) {
        const info = response.ValidateList[0];
        if (info && info?.OrderEntryYn === 'N') {
          if (info?.BillingInfoCnt === 0) {
            Alert.alert('BILLING INFO', 'Sorry! Billing info not available.', [
              { text: 'OK', onPress: () => GoToHome() },
            ]);
          } else if (info?.RebateCnt === 0) {
            Alert.alert(
              'REBATE CONFIGURATION',
              'Sorry! Rebate configuration not available.',
              [{ text: 'OK', onPress: () => GoToHome() }],
            );
          } else if (info?.InvConfigCnt === 0) {
            Alert.alert(
              'INVOICE CONFIGURATION',
              'Sorry! Invoice configuration not available.',
              [{ text: 'OK', onPress: () => GoToHome() }],
            );
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const goToRtlrOrdrs = (item: InvoiceUnservicedRetailerItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamUnservicedOrderList,
      params: {
        rtlrInfo: item,
      },
    });
  };

  const goToInvoiceCategories = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceCategories,
      params: {
        unservicedInvoice: true,
      },
    });
  };

  const renderRetailerItem = ({
    item,
  }: {
    item: InvoiceUnservicedRetailerItem;
  }) => <UnservicedOrderRetailerItem item={item} onPress={goToRtlrOrdrs} />;

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'List of Retailers'}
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
          <>
            <CustomFlatList
              data={loadMoreData}
              renderItem={renderRetailerItem}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              hasMore={hasMore}
              onEndReached={loadMore}
              isApiCall={true}
              showShimmer={true}
              shimmerComponent={<RetailerStockShimmer />}
              shimmerCount={1}
              shimmerHeight={120}
              shimmerBorderRadius={8}
            />
            <CustomFooter onPress={goToInvoiceCategories} title="NEW ORDER" />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: { flex: 1 },
  listContainer: { padding: 10 },
});

export default SakshamUnservicedOrderRetailers;
