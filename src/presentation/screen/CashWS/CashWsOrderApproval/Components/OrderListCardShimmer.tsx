import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const OrderListCardShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={styles.gradientHeader}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        >
          <View style={styles.headerContainer}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerHeaderColors}
              style={styles.orderIdShimmer}
            />

            <ShimmerPlaceholder
              shimmerColors={ShimmerHeaderColors}
              style={styles.statusBadgeShimmer}
            />
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          {[1, 2, 3].map((_, index) => (
            <View key={index} style={styles.lineItem}>
              <ShimmerPlaceholder
                shimmerColors={ShimmerColors}
                style={styles.iconShimmer}
              />
              <ShimmerPlaceholder
                shimmerColors={ShimmerColors}
                style={styles.labelShimmer}
              />
              <ShimmerPlaceholder
                shimmerColors={ShimmerColors}
                style={styles.valueShimmer}
              />
            </View>
          ))}
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  container: {
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    padding: 0,
    elevation: 2,
  },
  gradientHeader: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  },
  orderIdShimmer: {
    width: 140,
    height: 16,
    borderRadius: 4,
  },
  statusBadgeShimmer: {
    width: 80,
    height: 20,
    borderRadius: 10,
  },
  contentContainer: {
    padding: 10,
    gap: 6,
  },
  lineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  iconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  labelShimmer: {
    width: 90,
    height: 14,
    borderRadius: 4,
  },
  valueShimmer: {
    flex: 1,
    height: 14,
    borderRadius: 4,
  },
});

export default OrderListCardShimmer;
