import React from 'react';
import {ScrollView, View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SKUListShimmer = () => {
  const placeholderItemCount = 6;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.listScrollView}
      contentContainerStyle={styles.listContentContainer}>
      {Array.from({length: placeholderItemCount}).map((_, index) => (
        <View key={index} style={styles.skuItemCard}>
          {/* Title shimmer */}
          <ShimmerPlaceholder
            style={styles.skuTitleShimmer}
            shimmerColors={ShimmerColors}
          />

          {/* Price row shimmer */}
          <View style={styles.priceRow}>
            <View style={styles.pricePill}>
              <ShimmerPlaceholder
                style={styles.priceValueShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.priceLabelShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
            <View style={styles.pricePill}>
              <ShimmerPlaceholder
                style={styles.priceValueShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.priceLabelShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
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
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
    backgroundColor: Colors.full_white,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  skuTitleShimmer: {
    height: 14,
    width: '70%',
    borderRadius: 4,
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 2,
    gap: 10,
  },
  pricePill: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  priceValueShimmer: {
    height: 12,
    width: '50%',
    borderRadius: 6,
    marginBottom: 6,
  },
  priceLabelShimmer: {
    height: 10,
    width: 30,
    borderRadius: 5,
  },
});

export default SKUListShimmer;
