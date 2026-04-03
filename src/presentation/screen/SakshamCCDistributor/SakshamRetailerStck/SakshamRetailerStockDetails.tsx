import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { GetStockDetailsUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetStockDetailsUseCase';
import { SakshamRetailerStockRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamRetailerStockRepository';
import { IGetDetailParams } from '../../../../domain/repositories/ISakshamRetailerStockRepository';
import { RetailerStockItem } from '../../../../domain/entities/SakshamCCDistributor/RetailerStockItem.entities';
import { useFocusEffect } from '@react-navigation/native';
import { StockDetailsItem } from '../../../../domain/entities/SakshamCCDistributor/StockDetails.entities';
import { RetailerStockDetailsItem } from '../../../../domain/entities/SakshamCCDistributor/RetailerStockDetails.entities';
import CustomCards from '../../../components/CustomCards';
import CustomFlatList from '../../../components/CustomFlatList';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../theme/theme';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import SakshamRetailerStockShimmer from '../Components/SakshamRetailerStock/SakshamRetailerStockShimmer';
import SakshamRetailerStockHeader from '../Components/SakshamRetailerStock/SakshamRetailerStockHeader';
import { SakshamRetailerStockItem } from '../Components/SakshamRetailerStock/SakshamRetailerStockItem';

const SakshamRetailerStockDetails = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const { retailerInfo }: { retailerInfo: RetailerStockItem } = route.params;
  const sakshamRetailerStockRepository = new SakshamRetailerStockRepository();
  const getStockDetailsUseCase = new GetStockDetailsUseCase(
    sakshamRetailerStockRepository,
  );

  const [isLoading, setIsLoading] = useState(false);
  const [retailerDetails, setRetailerDetails] =
    useState<RetailerStockDetailsItem>({} as RetailerStockDetailsItem);
  const [stockDetails, setStockDetails] = useState<StockDetailsItem[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    stockDetails,
    [],
    { itemsPerPage: 10, initialPage: 1, onlyLoadMore: true },
  );

  useFocusEffect(
    useCallback(() => {
      if (retailerInfo) {
        getRetailerStockDetails();
      }
      return () => {
        resetLoadMore();
      };
    }, [retailerInfo]),
  );

  const getRetailerStockDetails = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const params: IGetDetailParams = {
        retailer_code: retailerInfo.DealerCode,
        depot_code: retailerInfo.DepotCode,
      };
      const res = await getStockDetailsUseCase.execute(params);
      if (res.RetailerDetails.length > 0) {
        setRetailerDetails(res.RetailerDetails[0]);
      }
      if (res.StockDetails.length > 0) {
        setStockDetails(res.StockDetails);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Retailer Pending Orders'}
        borderRadius={10}
      />
      <View style={styles.contentContainer}>
        {isLoading ? (
          <View style={{ marginHorizontal: 10, marginTop: 10 }}>
            <CustomShimmerEffect
              count={1}
              height={80}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : (
          <View style={styles.cardWrapper}>
            <SakshamRetailerStockHeader
              retailerDetails={retailerDetails}
              retailerInfo={retailerInfo}
            />
          </View>
        )}
        {isLoading ? (
          <View style={{ marginHorizontal: 5, marginTop: 5 }}>
            <CustomShimmerEffect
              count={10}
              customComponent={<SakshamRetailerStockShimmer />}
              height={80}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={SakshamRetailerStockItem}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            isApiCall={isApiCall}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={<SakshamRetailerStockShimmer />}
            shimmerHeight={80}
            shimmerWidth="100%"
            shimmerBorderRadius={8}
            shimmerCount={1}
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
  cardWrapper: {
    marginHorizontal: 5,
    marginTop: 4,
    marginBottom: 4,
  },
  retailerInfoContent: {
    padding: 16,
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
  },
  retailerName: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 2,
  },
  retailerDate: {
    color: '#666',
    fontSize: 11,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 4,
    paddingBottom: 12,
  },
  stockCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: 'transparent',
  },
  stockLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  productIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary_tints_bg_10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  bmName: {
    color: '#222',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  stockStatusPremium: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 2,
    borderRadius: 16,
    marginLeft: 12,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: 28,
    borderWidth: 1.2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    marginTop: 2,
    backgroundColor: 'transparent',
  },
  stockStatusTextPremium: {
    fontWeight: '600',
    fontSize: 11,
    alignSelf: 'center',
    letterSpacing: 0.2,
    textShadowColor: 'rgba(0,0,0,0.08)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    lineHeight: 16,
  },
  high_stock: {
    backgroundColor: Colors.GreenColor,
  },
  adq_stock: {
    backgroundColor: Colors.primary_shades_bg_5,
  },
  low_stock: {
    backgroundColor: Colors.color_amber,
  },
  no_stock: {
    backgroundColor: Colors.RedColor,
  },
  default_stock: {
    backgroundColor: '#757575',
  },
  mergedGradientHeader: {
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    minHeight: 70,
    position: 'relative',
  },
  premiumPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.full_white + '08',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '20%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '12',
  },
  headerRowMain: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    zIndex: 2,
  },
  nameContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dealerHeaderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    textAlign: 'center',
    lineHeight: 18,
  },
  codePill: {
    backgroundColor: Colors.full_white + '15',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
  },
  pillIcon: {
    marginRight: 4,
  },
  codePillText: {
    color: Colors.full_white,
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '600',
    letterSpacing: 0.5,
    lineHeight: 10,
  },
  dateChipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
  },
  dateIcon: {
    marginRight: 4,
  },
  dateChipText: {
    fontSize: 9,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 10,
  },
});

export default SakshamRetailerStockDetails;
