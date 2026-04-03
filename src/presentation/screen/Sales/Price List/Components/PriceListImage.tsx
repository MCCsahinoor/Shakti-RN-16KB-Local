import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import React from 'react';
import { PriceCategoryImage } from '../../../../../domain/entities/PriceList/PriceCategoryImage';
import { ScrollView } from 'react-native-gesture-handler';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';

interface Props {
  images: PriceCategoryImage[];
  navigation: any;
}

export const PriceListImage: React.FC<Props> = ({ images, navigation }) => {
  const groupedImages = images.reduce(
    (groups: Record<string, PriceCategoryImage[]>, item: any) => {
      const category = item.cg_name || 'Uncategorized';
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(item);
      return groups;
    },
    {},
  );

  const handleItemPress = (item: any) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.BrandList,
      params: {
        priceListItem: item,
      },
    });
  };

  const renderProductRow = (
    items: PriceCategoryImage[],
    startIndex: number,
  ) => {
    const rowItems = items.slice(startIndex, startIndex + 3);
    const remainingSlots = 3 - rowItems.length;

    return (
      <View key={startIndex} style={styles.productRow}>
        {rowItems.map((item: any, index: any) => (
          <Pressable
            key={item.oec_id}
            style={styles.productCard}
            onPress={() => handleItemPress(item)}
            android_ripple={{ color: Colors.primary_shades_bg + '10' }}>
            <LinearGradient
              colors={[Colors.full_white, Colors.primary_shades_bg + '30']}
              style={styles.cardGradient}>
              <View style={{
                padding: 10,
              }}>
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item.img }} style={styles.productImage} />
                </View>
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.oec_desc}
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
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        {Object.entries(
          groupedImages as Record<string, PriceCategoryImage[]>,
        ).map(([categoryName, items]) => (
          <View key={categoryName} style={styles.categorySection}>
            <View style={styles.categoryHeader}>
              <View style={styles.titleRow}>
                <Icon
                  name="cube"
                  size={20}
                  color={Colors.primary_shades_bg_3}
                  style={styles.categoryIcon}
                />
                <Text style={styles.categoryTitle}>{categoryName}</Text>
              </View>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_3 + '80',
                  Colors.primary_shades_bg_3 + '30',
                  Colors.primary_shades_bg + '10',
                ]}
                style={styles.categoryDivider}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
            </View>

            {/* Product Grid - Render in rows of 3 */}
            <View style={styles.productGrid}>
              {Array.from({ length: Math.ceil(items.length / 3) }).map(
                (_, rowIndex) => renderProductRow(items, rowIndex * 3),
              )}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: Colors.pageBackground,
  },
  scrollContent: {
    paddingBottom: 350,
  },
  container: {
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryHeader: {
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryTitle: {
    fontSize: 16,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    letterSpacing: -0.2,
    lineHeight: 26,
    textAlignVertical: 'center',
  },
  categoryIcon: {
    marginTop: 1,
  },
  categoryDivider: {
    height: 2,
    width: '100%',
    borderRadius: 2,
    marginTop: 1,
  },
  productGrid: {
    gap: 12,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  productCard: {
    flex: 1,
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    // elevation: 4,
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
  productImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  productInfo: {
    alignItems: 'center',
  },
  productName: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: '#2C2C2C',
    textAlign: 'center',
    lineHeight: 14,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
});

export default PriceListImage;
