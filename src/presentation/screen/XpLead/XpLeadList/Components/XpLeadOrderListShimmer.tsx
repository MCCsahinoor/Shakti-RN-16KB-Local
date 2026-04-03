import React from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';

const XpLeadOrderListShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        {/* Header shimmer matching modernOrderHeader */}
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerGradient}>
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerHeaderColors}
                style={styles.headerIcon}
              />
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerHeaderColors}
                style={styles.orderId}
              />
            </View>
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              shimmerColors={ShimmerHeaderColors}
              style={styles.chevron}
            />
          </View>
        </LinearGradient>

        {/* Body shimmer matching modernOrderBody */}
        <View style={styles.body}>
          {/* Grid row 1: Order Date */}
          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.smallIcon}
              />
              <View style={styles.gridContent}>
                <ShimmerPlaceholder
                  LinearGradient={LinearGradient}
                  shimmerColors={ShimmerColors}
                  style={styles.label}
                />
                <ShimmerPlaceholder
                  LinearGradient={LinearGradient}
                  shimmerColors={ShimmerColors}
                  style={styles.valueShort}
                />
              </View>
            </View>

            {/* Grid item 2: Status */}
            <View style={styles.gridItem}>
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.smallIcon}
              />
              <View style={styles.gridContent}>
                <ShimmerPlaceholder
                  LinearGradient={LinearGradient}
                  shimmerColors={ShimmerColors}
                  style={styles.label}
                />
                <ShimmerPlaceholder
                  LinearGradient={LinearGradient}
                  shimmerColors={ShimmerColors}
                  style={styles.valueMedium}
                />
              </View>
            </View>
          </View>

          {/* Total value container */}
          <View style={styles.valueContainer}>
            <View style={styles.valueLeft}>
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.walletIcon}
              />
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.valueLabel}
              />
            </View>
            <ShimmerPlaceholder
              LinearGradient={LinearGradient}
              shimmerColors={ShimmerColors}
              style={styles.amount}
            />
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  headerGradient: {
    borderRadius: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  orderId: {
    height: 14,
    borderRadius: 4,
    width: 120,
  },
  chevron: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  body: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    gap: 10,
  },
  gridItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  smallIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  gridContent: {
    flex: 1,
  },
  label: {
    width: 60,
    height: 10,
    borderRadius: 4,
    marginBottom: 4,
  },
  valueShort: {
    width: '50%',
    height: 12,
    borderRadius: 4,
  },
  valueMedium: {
    width: '70%',
    height: 12,
    borderRadius: 4,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_tints_bg_8,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 8,
  },
  valueLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  valueLabel: {
    width: 70,
    height: 12,
    borderRadius: 4,
  },
  amount: {
    width: 100,
    height: 14,
    borderRadius: 4,
  },
});

export default XpLeadOrderListShimmer;
