import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const CCDistOrderListShimmer = () => (
  <View style={styles.cardContainer}>
    <CustomCards>
      {/* Header Shimmer */}
      <LinearGradient
        style={styles.cardHeader}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}>
        <View style={styles.headerContent}>
          <View style={styles.orderInfo}>
            <ShimmerPlaceholder
              style={styles.headerIconShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.orderIdShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
          <View style={styles.headerRight}>
            <ShimmerPlaceholder
              style={styles.statusBadgeShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.arrowButtonShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
        </View>
      </LinearGradient>

      {/* Body Shimmer */}
      <View style={styles.cardBody}>
        <View style={styles.premiumStatsRow}>
          <View style={styles.statItem}>
            <ShimmerPlaceholder
              style={styles.iconWrapperShimmer}
              shimmerColors={ShimmerColors}
            />
            <View style={styles.statContent}>
              <ShimmerPlaceholder
                style={styles.statValueShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.statLabelShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <ShimmerPlaceholder
              style={styles.iconWrapperShimmer}
              shimmerColors={ShimmerColors}
            />
            <View style={styles.statContent}>
              <ShimmerPlaceholder
                style={styles.statValueShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.statLabelShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      </View>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 10,
    marginVertical: 6,
  },
  card: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    elevation: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  orderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.full_white + '30',
    marginRight: 6,
  },
  orderIdShimmer: {
    width: 80,
    height: 15,
    borderRadius: 4,
    backgroundColor: Colors.full_white + '30',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusBadgeShimmer: {
    width: 60,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.full_white + '20',
  },
  arrowButtonShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
  },
  cardBody: {
    padding: 10,
  },
  premiumStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_shades_bg_5 + '08',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '12',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconWrapperShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
  statContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statValueShimmer: {
    width: 40,
    height: 15,
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
  statLabelShimmer: {
    width: 50,
    height: 15,
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
  divider: {
    width: 1,
    height: '75%',
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
});

export default CCDistOrderListShimmer;
