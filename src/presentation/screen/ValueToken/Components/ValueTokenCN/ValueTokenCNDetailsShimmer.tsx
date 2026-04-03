import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerHeaderColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ValueTokenCNDetailsShimmer = () => {
  return (
    <View style={styles.shimmerCard}>
      <LinearGradient
        style={styles.shimmerGradient}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}>
        <View style={styles.shimmerContent}>
          <View style={styles.shimmerLeft}>
            <View style={styles.shimmerInfoRow}>
              <ShimmerPlaceholder
                style={styles.shimmerIcon}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerLabel}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </View>
          <View style={styles.shimmerRight}>
            <View style={styles.shimmerAmountContainer}>
              <ShimmerPlaceholder
                style={styles.shimmerAmount}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerAmountIcon}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerCard: {
    marginVertical: 5,
    borderRadius: 12,
    elevation: 6,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  shimmerGradient: {
    borderRadius: 12,
  },
  shimmerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  shimmerLeft: {
    flex: 1,
    marginRight: 16,
  },
  shimmerInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  shimmerIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  shimmerLabel: {
    width: 140,
    height: 16,
    borderRadius: 4,
    marginLeft: 8,
  },
  shimmerDate: {
    width: 110,
    height: 14,
    borderRadius: 4,
    marginLeft: 8,
  },
  shimmerRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  shimmerAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  shimmerAmountIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginLeft: 4,
  },
  shimmerAmount: {
    width: 90,
    height: 18,
    borderRadius: 4,
  },
});

export default ValueTokenCNDetailsShimmer;
