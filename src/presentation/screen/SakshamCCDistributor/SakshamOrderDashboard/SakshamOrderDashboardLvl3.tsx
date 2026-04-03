import { View, StyleSheet } from 'react-native';
import React, { useCallback, useState } from 'react';
import { DashboardDistInvlvl3UseCase } from '../../../../domain/useCases/SakshamCCDistributor/DashboardDistInvlvl3UseCase';
import { useFocusEffect } from '@react-navigation/native';
import { SakshamOrderDashboardRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { IDashboardDistInvlvl3Params } from '../../../../domain/repositories/ISakshamOrderDashboardRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { OrderEntryDashboard3RetailerList } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDashboard3RetailerList.entities';
import { OrderEntryDashboard3SKUList } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDashboard3SKUList.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import SakshamOrderDashboardLvl3Shimmer from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl3Shimmer';
import SakshamOrderDashboardLvl3Card from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl3Card';
import SakshamOrderDashboardLvl3Header from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl3Header';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { groupBy } from '../../../utils/groupBy';

const SakshamOrderDashboardLvl3 = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { level2Info, fromDate, toDate } = route.params;
  const sakshamOrderDashboardRepository = new SakshamOrderDashboardRepository();
  const dashboardDistInvlvl3UseCase = new DashboardDistInvlvl3UseCase(
    sakshamOrderDashboardRepository,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [retailerList, setRetailerList] = useState<
    OrderEntryDashboard3RetailerList[]
  >([]);
  const [skuList, setSkuList] = useState<OrderEntryDashboard3SKUList[]>([]);
  const [lvlThreeRtlrListGrpBy, setLvlThreeRtlrListGrpBy] = useState<any>({});
  const [groupedInvoiceList, setGroupedInvoiceList] = useState<any[]>([]);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    groupedInvoiceList,
    [],
    {
      itemsPerPage: 5,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );

  useFocusEffect(
    useCallback(() => {
      getDashboardDistInvlvl3();
    }, []),
  );

  const getDashboardDistInvlvl3 = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IDashboardDistInvlvl3Params = {
        dist_code: level2Info.IhDistCode,
        rtlr_code: level2Info.ih_retailer_code,
        fdate: fromDate,
        tdate: toDate,
      };
      const response = await dashboardDistInvlvl3UseCase.execute(params);
      if (response?.RetailerList?.length > 0) {
        setRetailerList(response.RetailerList);
        // Group retailer list by ih_invoice_display_id
        const groupedRetailerList = groupBy(
          response.RetailerList,
          'ih_invoice_display_id',
        );
        setLvlThreeRtlrListGrpBy(groupedRetailerList);
        // Convert grouped object to array for flat list
        const groupedArray = Object.entries(groupedRetailerList).map(
          ([invoiceKey, invoiceData]) => ({
            invoiceKey,
            invoiceData,
          }),
        );
        setGroupedInvoiceList(groupedArray);
      } else {
        setRetailerList([]);
        setLvlThreeRtlrListGrpBy({});
        setGroupedInvoiceList([]);
      }
      if (response?.SkuList?.length > 0) {
        setSkuList(response.SkuList);
      } else {
        setSkuList([]);
      }
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const showInvoiceDetails = async (invoiceKey: string, invoiceData: any[]) => {
    const lvlTwoRtlr_name = level2Info.dlr_dealer_name || level2Info.IhDistCode;
    const lvlTwoRtlr_code = level2Info.ih_retailer_code;
    const navParams = {
      rtlr_data: {
        dlr_dealer_name: lvlTwoRtlr_name,
        ih_retailer_code: lvlTwoRtlr_code,
      },
      inv_id: invoiceKey,
      inv_dtls: invoiceData,
      lvlThreeRtlrList: retailerList,
      lvlThreeSKUList: skuList,
      from_date: fromDate,
      to_date: toDate,
    };
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl3Invoices,
      params: {
        navParams: navParams,
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'ORDER DASHBOARD: Invoices'}
        borderRadius={10}
      />
      {isLoading ? (
        <View style={{ marginHorizontal: 5, marginTop: 5 }}>
          <CustomShimmerEffect count={1} height={100} borderRadius={12} />
        </View>
      ) : (
        <SakshamOrderDashboardLvl3Header
          retailerList={retailerList}
          fromDate={fromDate}
          toDate={toDate}
        />
      )}
      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={{ marginHorizontal: 10 }}>
            <CustomShimmerEffect
              count={5}
              height={120}
              borderRadius={12}
              customComponent={<SakshamOrderDashboardLvl3Shimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <SakshamOrderDashboardLvl3Card
                invoiceKey={item.invoiceKey}
                invoiceData={item.invoiceData}
                onPress={showInvoiceDetails}
              />
            )}
            keyExtractor={(item, idx) => item.invoiceKey || idx.toString()}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<SakshamOrderDashboardLvl3Shimmer />}
            shimmerCount={1}
            shimmerHeight={120}
            shimmerBorderRadius={12}
            isApiCall={isApiCall}
            hasMore={hasMore}
            onEndReached={loadMore}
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
  contentContainer: {
    flex: 1,
    marginTop: 0,
  },
  scrollContent: {
    paddingHorizontal: 10,
  },
});

export default SakshamOrderDashboardLvl3;
