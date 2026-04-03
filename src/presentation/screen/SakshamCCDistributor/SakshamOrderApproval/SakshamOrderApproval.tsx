import { View, StyleSheet, Alert } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { SakshamOrderApprovalRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderApprovalRepository';
import { DistPendingRtlrUseCase } from '../../../../domain/useCases/SakshamCCDistributor/DistPendingRtlrUseCase';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { DistPendingRtlrDetails } from '../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import SakshamOrderApprovalCard from '../Components/SakshamOrderApproval/SakshamOrderApprovalCard';
import CustomFlatList from '../../../components/CustomFlatList';
import SakshamOrderApprovalShimmer from '../Components/SakshamOrderApproval/SakshamOrderApprovalShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomFooter from '../../../components/CustomFooter';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { OrderEntryValidateUseCase } from '../../../../domain/useCases/SakshamCCDistributor/OrderEntryValidateUseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

const SakshamOrderApproval = ({ navigation }: { navigation: any }) => {
  const sakshamOrderApprovalRepository = new SakshamOrderApprovalRepository();
  const distPendingRtlrUseCase = new DistPendingRtlrUseCase(
    sakshamOrderApprovalRepository,
  );
  const orderEntryValidateUseCase = new OrderEntryValidateUseCase(
    sakshamOrderApprovalRepository,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [
    orderApprovalPendingRetailerList,
    setOrderApprovalPendingRetailerList,
  ] = useState<DistPendingRtlrDetails[]>([]);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    orderApprovalPendingRetailerList,
    [],
    {
      itemsPerPage: 5,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );
  useFocusEffect(
    useCallback(() => {
      getDistPendingRtlr();
      return () => {
        resetLoadMore();
      };
    }, []),
  );

  const getDistPendingRtlr = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const response = await distPendingRtlrUseCase.execute({
        dist_code: userDetails.default_dlr_code,
      });
      getOrderEntryValidate();
      console.log('distPendingRtlr ===>', response);
      if (response.RetailerList.length > 0) {
        setOrderApprovalPendingRetailerList(response.RetailerList);
      } else {
        setOrderApprovalPendingRetailerList([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getOrderEntryValidate = async () => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params = {
        dist_code: userDetails.default_dlr_code,
        rtlr_code: userDetails.userId,
      };
      const response = await orderEntryValidateUseCase.execute(params);

      const validateData = response.ValidateData;
      if (validateData.length > 0) {
        // Check if order entry is not allowed
        if (validateData[0].OrderEntryYn === 'N') {
          // Check billing info count
          if (validateData[0].BillingInfoCnt === 0) {
            Alert.alert('BILLING INFO', 'Sorry! Billing info not available.', [
              {
                text: 'OK',
                onPress: () => {
                  navigation.navigate('DrawerStack', {
                    screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                  });
                },
              },
            ]);
            return;
          }
          // Check rebate count
          else if (validateData[0].RebateCnt === 0) {
            Alert.alert(
              'REBATE CONFIGURATION',
              'Sorry! Rebate configuration not available.',
              [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.navigate('DrawerStack', {
                      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                    });
                  },
                },
              ],
            );
            return;
          }
          // Check invoice configuration count
          else if (validateData[0].InvConfigCnt === 0) {
            Alert.alert(
              'INVOICE CONFIGURATION',
              'Sorry! Invoice configuration not available.',
              [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.navigate('DrawerStack', {
                      screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                    });
                  },
                },
              ],
            );
            return;
          }
        }
      }
    } catch (error: any) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToDetails = (item: DistPendingRtlrDetails) => {
    console.log('item ===>', item);
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderApprovalDetails,
      params: {
        retailerInfo: item,
      },
    });
  };

  const goToInvoiceCategories = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceCategories,
      params: {
        unservicedInvoice: false,
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Order Approval'}
        borderRadius={10}
      />
      <View style={{ flex: 1, marginTop: 10 }}>
        {isLoading ? (
          <View style={{ marginHorizontal: 10 }}>
            <CustomShimmerEffect
              count={2}
              height={120}
              borderRadius={12}
              customComponent={<SakshamOrderApprovalShimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <SakshamOrderApprovalCard item={item} onPress={goToDetails} />
            )}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={{ padding: 10 }}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<SakshamOrderApprovalShimmer />}
            shimmerCount={1}
            shimmerHeight={120}
            shimmerBorderRadius={12}
            isApiCall={isApiCall}
            hasMore={hasMore}
            onEndReached={loadMore}
          />
        )}
      </View>
      <CustomFooter
        onPress={() => {
          goToInvoiceCategories();
        }}
        title="CREATE INVOICE"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default SakshamOrderApproval;
