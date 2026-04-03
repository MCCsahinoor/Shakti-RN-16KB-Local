import { View, Text, StyleSheet } from 'react-native';
import React, { useCallback, useState } from 'react';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { SakshamOrderDashboardRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import { DashboardDistInvlvl2UseCase } from '../../../../domain/useCases/SakshamCCDistributor/DashboardDistInvlvl2UseCase';
import { IDashboardDistInvlvl2Params } from '../../../../domain/repositories/ISakshamOrderDashboardRepository';
import { useFocusEffect } from '@react-navigation/native';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { OrderEntryDashboard2Model } from '../../../../domain/entities/SakshamCCDistributor/OrderEntryDashboard2Model.entities';
import SakshamOrderDashboardLvl2Card from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl2Card';
import { Colors, Fonts } from '../../../theme/theme';
import CustomFlatList from '../../../components/CustomFlatList';
import SakshamOrderDashboardLvl2Shimmer from '../Components/SakshamOrderDashboard/SakshamOrderDashboardLvl2Shimmer';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const SakshamOrderDashboardLvl2 = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { level1Info, fromDate, toDate } = route.params;
  const sakshamOrderDashboardRepository = new SakshamOrderDashboardRepository();
  const dashboardDistInvlvl2UseCase = new DashboardDistInvlvl2UseCase(
    sakshamOrderDashboardRepository,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [dashboardDistInvlvl2, setDashboardDistInvlvl2] = useState<
    OrderEntryDashboard2Model[]
  >([]);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    dashboardDistInvlvl2,
    [],
    {
      itemsPerPage: 5,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );

  useFocusEffect(
    useCallback(() => {
      getDashboardDistInvlvl2();
    }, []),
  );

  const getDashboardDistInvlvl2 = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: IDashboardDistInvlvl2Params = {
        dist_code: userDetails.default_dlr_code,
        fdate: fromDate,
        tdate: toDate,
      };
      const response = await dashboardDistInvlvl2UseCase.execute(params);
      console.log('dashboardDistInvlvl2UseCase: ', response);
      if (response.DashboardList.length > 0) {
        setDashboardDistInvlvl2(response.DashboardList);
      } else {
        setDashboardDistInvlvl2([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToDashboardDistInvlvl3 = async (item: OrderEntryDashboard2Model) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SakshamOrderDashboardLvl3,
      params: {
        level2Info: item,
        fromDate,
        toDate,
      },
    });
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'ORDER DASHBOARD: Retailers'}
        borderRadius={10}
      />
      <View style={styles.premiumDatePillSolid}>
        <View style={styles.horizontalDateRow}>
          <FontAwesome5
            name="calendar-alt"
            size={14}
            color={Colors.primary_shades_bg_5}
            style={styles.dateIcon}
          />
          <Text style={styles.dateLabelSolid}>From Date: </Text>
          <Text style={styles.dateValueSolid}>{fromDate}</Text>
          <View style={styles.verticalDividerSolid} />
          <FontAwesome5
            name="calendar-alt"
            size={14}
            color={Colors.primary_shades_bg_5}
            style={styles.dateIcon}
          />
          <Text style={styles.dateLabelSolid}>To Date: </Text>
          <Text style={styles.dateValueSolid}>{toDate}</Text>
        </View>
      </View>
      <View style={{ flex: 1, marginTop: 10 }}>
        {isLoading ? (
          <View style={{ marginHorizontal: 10 }}>
            <CustomShimmerEffect
              count={3}
              height={120}
              borderRadius={12}
              customComponent={<SakshamOrderDashboardLvl2Shimmer />}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({ item }) => (
              <SakshamOrderDashboardLvl2Card
                item={item}
                onPress={() => {
                  goToDashboardDistInvlvl3(item);
                }}
              />
            )}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={{ padding: 10 }}
            showsVerticalScrollIndicator={false}
            showShimmer={true}
            shimmerComponent={<SakshamOrderDashboardLvl2Shimmer />}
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
  inputCardCustom: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowColor: 'transparent',
    margin: 0,
    padding: 0,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  inputLabel: {
    flex: 1,
    fontSize: 13,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  inputValue: {
    flex: 1,
    fontSize: 13,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'right',
  },
  onlyInfoCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
  },
  sorryText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    marginBottom: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  noRecordText: {
    fontSize: 14,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
  },
  loadingText: {
    fontSize: 14,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
    textAlign: 'center',
    marginTop: 20,
  },
  horizontalDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateIcon: {
    marginRight: 4,
    marginLeft: 1,
  },
  verticalDividerSolid: {
    width: 1,
    height: 18,
    backgroundColor: Colors.primary_shades_bg_5,
    opacity: 0.18,
    marginHorizontal: 10,
    borderRadius: 1,
  },
  dateLabelSolid: {
    fontSize: 11,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.85,
    marginRight: 1,
    lineHeight: 18,
  },
  dateValueSolid: {
    fontSize: 11,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    marginRight: 2,
    marginLeft: 1,
    letterSpacing: 0.1,
    lineHeight: 18,
  },
  premiumDatePillSolid: {
    borderRadius: 22,
    backgroundColor: Colors.primary_tints_bg_10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 6,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 1,
    alignSelf: 'center',
  },
});
export default SakshamOrderDashboardLvl2;
