import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const GroupHeaderShimmer = () => (
  <View style={styles.groupHeaderShimmer}>
    <LinearGradient
      colors={[Colors.primary_tints_bg_1, Colors.primary_shades_bg_5]}
      style={styles.groupHeaderGradient}>
      <View style={styles.groupHeaderContent}>
        <ShimmerPlaceholder
          style={styles.shimmerIcon}
          shimmerColors={ShimmerHeaderColors}
        />
        <ShimmerPlaceholder
          style={styles.shimmerText}
          shimmerColors={ShimmerHeaderColors}
        />
      </View>
    </LinearGradient>
  </View>
);

const SakshamInvoiceCategoryShimmer = () => (
  <View style={styles.container}>
    {/* First Category Group */}
    <View style={styles.categoryGroup}>
      <GroupHeaderShimmer />
      <View style={styles.categoryGrid}>
        {Array.from({ length: 3 }).map((_, idx) => (
          <View key={`first-${idx}`} style={styles.categoryCard}>
            <View style={styles.cardContainer}>
              <LinearGradient
                colors={[Colors.full_white, Colors.primary_tints_bg_8]}
                style={styles.cardGradient}>
                <ShimmerPlaceholder
                  style={styles.cardShimmerCircle}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.cardShimmerLine}
                  shimmerColors={ShimmerColors}
                />
              </LinearGradient>
            </View>
          </View>
        ))}
      </View>
    </View>

    {/* Second Category Group */}
    <View style={styles.categoryGroup}>
      <GroupHeaderShimmer />
      <View style={styles.categoryGrid}>
        {Array.from({ length: 6 }).map((_, idx) => (
          <View key={`second-${idx}`} style={styles.categoryCard}>
            <View style={styles.cardContainer}>
              <LinearGradient
                colors={[Colors.full_white, Colors.primary_tints_bg_8]}
                style={styles.cardGradient}>
                <ShimmerPlaceholder
                  style={styles.cardShimmerCircle}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.cardShimmerLine}
                  shimmerColors={ShimmerColors}
                />
              </LinearGradient>
            </View>
          </View>
        ))}
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingBottom: 150,
  },
  categoryGroup: {
    marginBottom: 32,
    backgroundColor: 'transparent',
  },
  groupHeaderShimmer: {
    marginBottom: 20,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  groupHeaderGradient: {
    borderRadius: 10,
  },
  groupHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  shimmerIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 8,
  },
  shimmerText: {
    flex: 1,
    height: 16,
    borderRadius: 8,
    marginLeft: 8,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: '31%',
    marginBottom: 12,
  },
  cardContainer: {
    height: 120,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardGradient: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardContent: {
    padding: 16,
  },
  cardShimmerCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginBottom: 12,
  },
  cardShimmerLine: {
    width: 60,
    height: 14,
    borderRadius: 7,
  },
});

export default SakshamInvoiceCategoryShimmer;
