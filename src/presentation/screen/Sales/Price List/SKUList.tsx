import { Text, View } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import { StyleSheet } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import SKUListShimmer from './Components/SKUListShimmer';
import { useCallback, useState } from 'react';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { PriceListRepository } from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import { GetSKUListUseCase } from '../../../../domain/useCases/PriceList/SKUList.ts.UseCase';
import { ScrollView } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import { useFocusEffect } from '@react-navigation/native';

const SKUList = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const SkuListUseCase = new GetSKUListUseCase(priceRepository);
  const [skuList, setskuList] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      fetchSkuList(route.params.selectedShadetList);
    }, [route.params.selectedShadetList]),
  );

  const fetchSkuList = async (skuDataList: any) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const jsonList: any[] = [];
      skuDataList.forEach((element: any) => {
        jsonList.push({ prd_code: element.prd_code, shd_code: element.shd_code });
      });
      const skuData = await SkuListUseCase.execute({
        UserId: userDetails.userId,
        jsonstr: JSON.stringify(jsonList),
      });
      setskuList(skuData.data || []);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'SKU'} />
      {isLoading ? (
        <SKUListShimmer />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.listScrollView}
          contentContainerStyle={styles.listContentContainer}>
          {skuList?.map((item: any, i: number) => (
            <View key={i} style={{
              marginHorizontal: 10,
              marginBottom: 10,
            }}>
              <LinearGradient
                // key={`${item.sku_code}-${i}`}
                colors={[Colors.full_white, Colors.primary_tints_bg_10]}
                style={styles.skuItemCard}>
                <View style={{
                  paddingVertical: 10,
                  paddingHorizontal: 10,
                }}>
                  <Text style={styles.skuTitle}>{item.sku_desc}</Text>
                  <View style={styles.priceRow}>
                    <View style={styles.pricePillBlue}>
                      <Text style={styles.priceBlue}>
                        {formatIndianCurrency(item.sku_dnp)}
                      </Text>
                      <Text style={styles.pillLabel}>DNP</Text>
                    </View>
                    <View style={styles.pricePillGreen}>
                      <Text style={styles.priceGreen}>
                        {formatIndianCurrency(item.sku_mrp)}
                      </Text>
                      <Text style={styles.pillLabel}>MRP</Text>
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  listScrollView: {
    backgroundColor: Colors.pageBackground,
  },
  listContentContainer: {
    paddingVertical: 10,
  },
  skuItemCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5EAF6',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  skuTitle: {
    fontSize: 12,
    color: Colors.textColor,
    textAlign: 'left',
    marginBottom: 8,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 2,
  },
  pricePillBlue: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    marginRight: 8,
  },
  pricePillGreen: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    marginLeft: 8,
  },
  priceBlue: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
  },
  priceGreen: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.GreenColor,
  },
  pillLabel: {
    fontSize: 10,
    marginTop: 3,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  shimmerTitleBar: {
    height: 12,
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 6,
    marginBottom: 10,
  },
  shimmerPill: {
    flex: 1,
    height: 34,
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 16,
    marginHorizontal: 8,
  },
});

export default SKUList;
