import { StyleSheet, Text, View } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { useCallback, useState } from 'react';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { DepotStockRepository } from '../../../../infrastructure/repositories/DepotStock/DepotStockRepository';
import { GetDepotStockSkuUseCase } from '../../../../domain/useCases/DepotStock/DepotStockSkuList.UseCase';
import { Colors, Fonts } from '../../../theme/theme';
import { PriceCategoryImage } from '../../../../domain/entities/PriceList/PriceCategoryImage';
import { StockCard } from './Components/StockCard';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useFocusEffect } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CommonHeader from './Components/CommonHeader';

const DepotStockSkuList: React.FC<any> = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const depotStockRepository = new DepotStockRepository();
  const DepotStockSkuListUseCase = new GetDepotStockSkuUseCase(
    depotStockRepository,
  );
  const [skuList, setskuList] = useState<any>([]);
  const [priceListItem, setPriceListItem] = useState<PriceCategoryImage | null>(
    null,
  );
  const [isApiCall, setIsApiCall] = useState(false);
  const { isFromDepotStockList } = route.params;

  const { loadMoreData, hasMore, loadMore, resetLoadMore, resetSearch } =
    useSearchAndLoadMore(skuList, [], {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: true,
    });

  useFocusEffect(
    useCallback(() => {
      console.log(route.params);
      if (route?.params?.priceListItem as PriceCategoryImage) {
        setPriceListItem(route.params.priceListItem);
      }
      fetchSkuList(route.params.selectedShadetList);
      return () => {
        setIsApiCall(false);
        setskuList([]);
        resetLoadMore();
        resetSearch();
      };
    }, [route?.params?.priceListItem, route?.params?.selectedShadetList]),
  );

  const fetchSkuList = async (skuDataList: any) => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const jsonList: any[] = [];
      skuDataList.forEach((element: any) => {
        jsonList.push({ prd_code: element.prd_code, shd_code: element.shd_code });
      });
      const skuData = await DepotStockSkuListUseCase.execute({
        UserId: userDetails.userId,
        jsonstr: JSON.stringify(jsonList),
        Dlr_Code: userDetails.default_dlr_code,
        // Dlr_Code: '64326',
      });
      const stockData = skuData.data || [];
      setskuList(stockData);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'SKU'} />
      <View style={{ flex: 1 }}>
        {!isFromDepotStockList && (
          <CommonHeader
            CategoryName={priceListItem?.cg_name}
            ProductName={priceListItem?.oec_desc}
            BrandName={route?.params?.priceListItem?.oeb_desc}
          />
        )}
        <View style={styles.legendWrapper}>
          <LinearGradient
            colors={[Colors.full_white, Colors.primary_tints_bg_10]}
            style={styles.legendBar}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}>
            <View style={styles.legendContainer}>
              <View style={styles.legendPill}>
                <View
                  style={[styles.legendDot, { backgroundColor: Colors.RedColor }]}
                />
                <Text style={styles.legendPillText}>No Stock</Text>
              </View>
              <View style={styles.legendPill}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: Colors.color_purple },
                  ]}
                />
                <Text style={styles.legendPillText}>Limited</Text>
              </View>
              <View style={styles.legendPill}>
                <View
                  style={[styles.legendDot, { backgroundColor: Colors.GreenColor }]}
                />
                <Text style={styles.legendPillText}>Available</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
        {isLoading ? (
          <View style={{ marginHorizontal: 10, marginTop: 10 }}>
            <CustomShimmerEffect
              count={15}
              height={80}
              width="100%"
              borderRadius={10}
            />
          </View>
        ) : (
          <CustomFlatList
            data={loadMoreData}
            keyExtractor={(item: any, index: number) =>
              String(item?.prd_code ?? '') + '-' + String(index)
            }
            renderItem={({ item, index }: any) => (
              <View style={{ marginBottom: 8 }}>
                <StockCard item={item} key={index} status={'no_stock'} />
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 50 }}
            showsVerticalScrollIndicator={false}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            hasMore={hasMore}
            isApiCall={isApiCall}
          />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.color_black,
    fontFamily: Fonts.PoppinsRegular,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
  },
  priceBoxBlue: {
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3,
    borderRadius: 5,
    padding: 10,
    marginLeft: 18,
    alignItems: 'center',
    width: 110,
  },
  priceBlue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary_shades_bg_3,
  },
  priceBoxGreen: {
    borderWidth: 1,
    borderColor: Colors.GreenColor,
    borderRadius: 5,
    marginRight: 18,
    padding: 10,
    alignItems: 'center',
    width: 120,
  },
  priceGreen: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.GreenColor,
  },
  label: {
    fontSize: 12,
    fontWeight: '300',
    color: '#555',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  containerStock: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    paddingTop: 20,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    padding: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    borderColor: '#ccc',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 6,
    marginRight: 6,
    color: 'red',
  },
  legendLabel: {
    fontSize: 12,
    color: '#000',
    marginTop: -5,
  },
  legendWrapper: {
    marginHorizontal: 12,
    marginVertical: 8,
  },
  legendBar: {
    flexDirection: 'row',
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '15',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  legendPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  legendPillText: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
});

export default DepotStockSkuList;
