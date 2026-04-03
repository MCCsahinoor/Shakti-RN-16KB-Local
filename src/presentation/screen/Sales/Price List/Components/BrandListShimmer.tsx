import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const BrandListShimmer = () => {
  const brandItems = 9;

  const renderShimmerRow = (itemCount: number, startIndex: number) => {
    const rowItems = Math.min(3, itemCount - startIndex);
    const remainingSlots = 3 - rowItems;

    return (
      <View key={startIndex} style={styles.brandRow}>
        {Array.from({length: rowItems}).map((_, index) => (
          <View key={index} style={styles.brandCard}>
            <View style={styles.cardGradient}>
              <View style={styles.imageWrapper}>
                <ShimmerPlaceholder
                  style={styles.brandImageShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
              <View style={styles.brandInfo}>
                <ShimmerPlaceholder
                  style={styles.brandNameShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
        ))}
        {Array.from({length: remainingSlots}).map((_, index) => (
          <View key={`empty-${index}`} style={styles.emptyCard} />
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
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

      {/* Brand Grid Shimmer - Render in rows of 3 */}
      <View style={styles.brandGrid}>
        {Array.from({length: Math.ceil(brandItems / 3)}).map((_, rowIndex) =>
          renderShimmerRow(brandItems, rowIndex * 3),
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 10,
    backgroundColor: Colors.pageBackground,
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
  brandGrid: {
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
  brandImageShimmer: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  brandInfo: {
    alignItems: 'center',
  },
  brandNameShimmer: {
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

export default BrandListShimmer;
