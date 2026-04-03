import { Pressable, View } from 'react-native';
import { ScrollView, Text } from 'react-native-gesture-handler';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomCards from '../../../components/CustomCards';
import { StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import { Image } from 'react-native';
import { useCallback, useState } from 'react';
import { PriceListRepository } from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import { GetBrandListUseCase } from '../../../../domain/useCases/PriceList/BrandList.UseCase';
import { BrandListDataProps } from '../../../../domain/entities/PriceList/BrandListData';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { PriceCategoryImage } from '../../../../domain/entities/PriceList/PriceCategoryImage';
import BrandListShimmer from './Components/BrandListShimmer';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { useFocusEffect } from '@react-navigation/native';
import CommonHeader from '../DepotStock/Components/CommonHeader';

const BrandList = ({ navigation, route }: any) => {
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
    }, [route?.params?.priceListItem]),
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
      console.log('this is brandlist image', brandImageData);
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
      screen: COMMON_APP_ROUTE_NAME.ProductList,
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
            {/* Gradient Background */}
            <LinearGradient
              colors={[Colors.full_white, Colors.primary_shades_bg + '30']}
              style={styles.cardGradient}>
              <View style={{
                padding: 10,
              }}>
                {/* Brand Image */}
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item.img }} style={styles.brandImage} />
                </View>

                {/* Brand Info */}
                <View style={styles.brandInfo}>
                  <Text style={styles.brandName} numberOfLines={2}>
                    {item?.oeb_desc || '-'}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </Pressable>
        ))}

        {/* Fill remaining slots with empty views to maintain alignment */}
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
            {brandListImages.length > 0 &&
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
    padding: 10,
  },
  modernInfoContainer: {
    marginHorizontal: 16,
    marginVertical: 12,
  },
  modernInfoCard: {
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  modernCardGradient: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    overflow: 'hidden',
  },
  modernCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: Colors.primary_tints_bg_10 + '50',
  },
  modernHeaderIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_shades_bg_3 + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  modernCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    letterSpacing: -0.3,
  },
  modernInfoContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  modernInfoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  modernInfoIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary_shades_bg_3 + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  modernInfoTextContainer: {
    flex: 1,
  },
  modernInfoLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.lightGreyText,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  modernInfoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 20,
  },
  modernDivider: {
    height: 1,
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    marginVertical: 4,
    marginLeft: 52,
  },
  // Keep existing styles
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '300',
    color: '#555',
    fontFamily: Fonts.PoppinsMedium,
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.color_black,
    fontFamily: Fonts.PoppinsRegular,
  },
  sectionHeader: {
    marginBottom: 16,
    paddingHorizontal: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  categoryIcon: {
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    letterSpacing: -0.2,
    lineHeight: 26,
    textAlignVertical: 'center',
  },
  categoryDivider: {
    height: 3,
    width: '100%',
    borderRadius: 2,
    marginTop: 1,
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
  brandImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    borderRadius: 8,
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

export default BrandList;
