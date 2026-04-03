import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PriceListShimmer = () => {
  // Simulate 3 categories with different numbers of items
  const categories = [
    {name: 'Category 1', itemCount: 6},
    {name: 'Category 2', itemCount: 9},
    {name: 'Category 3', itemCount: 3},
  ];

  const renderShimmerRow = (itemCount: number, startIndex: number) => {
    const rowItems = Math.min(3, itemCount - startIndex);
    const remainingSlots = 3 - rowItems;

    return (
      <View key={startIndex} style={styles.productRow}>
        {Array.from({length: rowItems}).map((_, index) => (
          <View key={index} style={styles.productCard}>
            {/* Gradient Background Shimmer */}
            <View style={styles.cardGradient}>
              {/* Product Image Shimmer */}
              <View style={styles.imageWrapper}>
                <ShimmerPlaceholder
                  style={styles.productImageShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>

              {/* Product Name Shimmer */}
              <View style={styles.productInfo}>
                <ShimmerPlaceholder
                  style={styles.productNameShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
        ))}

        {/* Fill remaining slots with empty views to maintain alignment */}
        {Array.from({length: remainingSlots}).map((_, index) => (
          <View key={`empty-${index}`} style={styles.emptyCard} />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {categories.map((category, categoryIndex) => (
        <View key={categoryIndex} style={styles.categorySection}>
          {/* Category Header Shimmer */}
          <View style={styles.categoryHeader}>
            <View style={styles.titleRow}>
              <ShimmerPlaceholder
                style={styles.iconShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.categoryTitleShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
            <ShimmerPlaceholder
              style={styles.categoryDividerShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>

          {/* Product Grid Shimmer - Render in rows of 3 */}
          <View style={styles.productGrid}>
            {Array.from({length: Math.ceil(category.itemCount / 3)}).map(
              (_, rowIndex) =>
                renderShimmerRow(category.itemCount, rowIndex * 3),
            )}
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 10,
    backgroundColor: Colors.pageBackground,
  },
  categorySection: {
    marginBottom: 20,
  },
  categoryHeader: {
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  categoryTitleShimmer: {
    height: 24,
    width: 120,
    borderRadius: 4,
    marginBottom: 6,
  },
  categoryDividerShimmer: {
    height: 3,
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
    minHeight: 120,
  },
  cardGradient: {
    flex: 1,
    padding: 10,
    borderRadius: 12,
    backgroundColor: Colors.full_white,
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
  productImageShimmer: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  productInfo: {
    alignItems: 'center',
  },
  productNameShimmer: {
    height: 14,
    width: '80%',
    borderRadius: 3,
    alignSelf: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconShimmer: {
    width: 20,
    height: 20,
    borderRadius: 5,
  },
});

export default PriceListShimmer;
