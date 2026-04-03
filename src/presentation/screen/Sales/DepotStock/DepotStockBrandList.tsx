import { Pressable, View } from 'react-native';
import { ScrollView, Text } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { Colors } from '../../../theme/theme';
import { Fonts } from '../../../theme/theme';
import { Image } from 'react-native';
import { useCallback, useState } from 'react';
import { PriceListRepository } from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import { GetBrandListUseCase } from '../../../../domain/useCases/PriceList/BrandList.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { PriceCategoryImage } from '../../../../domain/entities/PriceList/PriceCategoryImage';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import React from 'react';
import BrandListShimmer from '../Price List/Components/BrandListShimmer';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import CommonHeader from './Components/CommonHeader';

const DepotStockBrandList = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(true);
  const [brandListImages, setbrandListImages] = useState<any>(null);
  const [priceListItem, setPriceListItem] = useState<PriceCategoryImage | null>(
    null,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const BrandListUseCase = new GetBrandListUseCase(priceRepository);

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.priceListItem as PriceCategoryImage) {
        fetchBrandImageList(route.params.priceListItem?.oec_id);
        setPriceListItem(route.params.priceListItem);
      }
    }, []),
  );

  const fetchBrandImageList = async (catId: string) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const brandImageData = await BrandListUseCase.execute({
        UserId: userDetails.userId,
        cat_id: catId,
      });
      setbrandListImages(brandImageData.data);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleItemPress = (item: any) => {
    const mergedItem = {
      ...item,
      cg_name: priceListItem?.cg_name,
      oec_desc: priceListItem?.oec_desc,
    };
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.DepotStockProductList,
      params: {
        priceListItem: mergedItem,
      },
    });
  };

  const renderBrandRow = (items: any[], startIndex: number) => {
    const rowItems = items.slice(startIndex, startIndex + 3);
    const remainingSlots = 3 - rowItems.length;

    return (
      <View key={startIndex} style={styles.brandRow}>
        {rowItems.map((item: any, index: any) => (
          <Pressable
            key={index}
            style={styles.brandCard}
            onPress={() => handleItemPress(item)}
            android_ripple={{ color: Colors.primary_shades_bg + '10' }}>
            <LinearGradient
              colors={[Colors.full_white, Colors.primary_shades_bg + '30']}
              style={styles.cardGradient}>
              <View style={{ padding: 10 }}>
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item.img }} style={styles.brandImage} />
                </View>
                <View style={styles.brandInfo}>
                  <Text style={styles.brandName} numberOfLines={2}>
                    {item?.oeb_desc || '-'}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </Pressable>
        ))}
        {Array.from({ length: remainingSlots }).map((_, index) => (
          <View key={`empty-${index}`} style={styles.emptyCard} />
        ))}
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'Brand'} />
      <CommonHeader
        CategoryName={priceListItem?.cg_name}
        ProductName={priceListItem?.oec_desc}
      />
      {isLoading ? (
        <BrandListShimmer />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}>
          <View style={styles.brandGrid}>
            {brandListImages &&
              brandListImages.length > 0 &&
              Array.from({ length: Math.ceil(brandListImages.length / 3) }).map(
                (_, rowIndex) => renderBrandRow(brandListImages, rowIndex * 3),
              )}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F4F4F4',
    borderRadius: 12,
    padding: 12,
    margin: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 4,
    elevation: 2,
  },
  label: {
    fontSize: 12,
    fontWeight: '300',
    color: '#555',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.color_black,
    fontFamily: Fonts.PoppinsRegular,
  },
  imageBox: {
    borderRadius: 10,
    backgroundColor: Colors.full_white,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    padding: 10,
  },
  brandImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  productText: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_black,
    textAlign: 'center',
  },
  scrollView: {
    backgroundColor: Colors.pageBackground,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  brandGrid: {
    paddingHorizontal: 10,
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandCard: {
    flex: 1,
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    minHeight: 130,
  },
  cardGradient: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
  },
  emptyCard: {
    flex: 1,
  },
  imageWrapper: {
    marginBottom: 8,
    alignItems: 'center',
  },
  brandInfo: {
    alignItems: 'center',
  },
  brandName: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: '#2C2C2C',
    textAlign: 'center',
    lineHeight: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
});

export default DepotStockBrandList;
