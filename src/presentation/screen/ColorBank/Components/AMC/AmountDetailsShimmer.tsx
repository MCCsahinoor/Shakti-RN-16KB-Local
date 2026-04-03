import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const AmountDetailsShimmer = () => {
  return (
    <View style={styles.amountDetailsShimmer}>
      <View style={styles.shimmerColumn}>
        <View style={styles.shimmerAmountContainer}>
          <ShimmerPlaceholder
            style={styles.shimmerIcon}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.shimmerAmount}
            shimmerColors={ShimmerColors}
          />
        </View>
        <ShimmerPlaceholder
          style={styles.shimmerLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
      <View style={styles.shimmerColumn}>
        <View style={styles.shimmerAmountContainer}>
          <ShimmerPlaceholder
            style={styles.shimmerIcon}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.shimmerAmount}
            shimmerColors={ShimmerColors}
          />
        </View>
        <ShimmerPlaceholder
          style={styles.shimmerLabel}
          shimmerColors={ShimmerColors}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  amountDetailsShimmer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    elevation: 8,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: {width: 0, height: -4},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    height: 60,
    borderWidth: 1,
    borderColor: Colors.color_dark_gray + '20',
  },
  shimmerColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
  },
  shimmerAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
    marginBottom: 1,
  },
  shimmerIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 2,
  },
  shimmerAmount: {
    width: 70,
    height: 14,
    borderRadius: 4,
  },
  shimmerLabel: {
    width: 100,
    height: 10,
    borderRadius: 4,
  },
});
