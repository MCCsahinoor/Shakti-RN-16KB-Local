import React from 'react';
import {View, StyleSheet} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ValueTokenCNShimmer = () => {
  return (
    <View style={styles.shimmerCard}>
      <CustomCards>
        <View style={styles.shimmerContent}>
          <View style={styles.shimmerLeft}>
            <View style={styles.shimmerInfoRow}>
              <ShimmerPlaceholder
                style={styles.shimmerIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerLabel}
                shimmerColors={ShimmerColors}
              />
            </View>
            <View style={styles.shimmerInfoRow}>
              <ShimmerPlaceholder
                style={styles.shimmerIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerDate}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
          <View style={styles.shimmerRight}>
            <View style={styles.shimmerAmountContainer}>
              <ShimmerPlaceholder
                style={styles.shimmerAmountIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerAmount}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerCard: {
    marginBottom: 10,
  },
  shimmerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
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
    height: 14,
    borderRadius: 4,
    marginLeft: 8,
  },
  shimmerDate: {
    width: 110,
    height: 12,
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
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  shimmerAmountIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  shimmerAmount: {
    width: 90,
    height: 12,
    borderRadius: 4,
    marginLeft: 4,
  },
});

export default ValueTokenCNShimmer;
