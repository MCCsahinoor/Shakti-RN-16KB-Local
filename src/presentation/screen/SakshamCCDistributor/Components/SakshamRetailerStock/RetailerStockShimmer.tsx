import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const RetailerStockShimmer = () => {
  return (
    <View style={styles.cardWrapper}>
      <View style={styles.card}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerGradient}>
          <View style={styles.headerContent}>
            <View style={styles.headerLeft}>
              <ShimmerPlaceholder
                style={styles.iconShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.titleShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
            <ShimmerPlaceholder
              style={styles.arrowShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
        </LinearGradient>
        <View style={styles.content}>
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <ShimmerPlaceholder
                style={styles.infoIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View style={styles.infoContent}>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoItem}>
              <ShimmerPlaceholder
                style={styles.infoIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View style={styles.infoContent}>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    marginBottom: 16,
  },
  card: {
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    overflow: 'hidden',
  },
  headerGradient: {
    borderRadius: 8,
    minHeight: 48,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  titleShimmer: {
    height: 16,
    width: 200,
    borderRadius: 4,
  },
  arrowShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  content: {
    padding: 10,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoIconShimmer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  labelShimmer: {
    height: 10,
    width: 60,
    borderRadius: 2,
    marginBottom: 4,
  },
  valueShimmer: {
    height: 12,
    width: 80,
    borderRadius: 2,
  },
  divider: {
    width: 1,
    height: 50,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginHorizontal: 20,
  },
});

export default RetailerStockShimmer;
