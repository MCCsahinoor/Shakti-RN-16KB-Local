import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerHeaderColors, ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ROWS_COUNT = 3; // Number of shimmer rows to show

const BusinessDetailsShimmer = () => {
  return (
    <View style={styles.container}>
      {/* Header Blue Background + Shimmer Cells */}
      <View style={styles.headerBackground}>
        <ShimmerPlaceholder style={[styles.headerCell, { flex: 2.5 }]} shimmerColors={ShimmerHeaderColors} />
        <ShimmerPlaceholder style={[styles.headerCell, { flex: 1.5 }]} shimmerColors={ShimmerHeaderColors} />
        <ShimmerPlaceholder style={[styles.headerCell, { flex: 1.8 }]} shimmerColors={ShimmerHeaderColors} />
        <ShimmerPlaceholder style={[styles.headerCell, { flex: 2 }]} shimmerColors={ShimmerHeaderColors} />
        <ShimmerPlaceholder style={[styles.headerCell, { flex: 1 }]} shimmerColors={ShimmerHeaderColors} />
      </View>

      {/* Shimmer Rows */}
      {[...Array(ROWS_COUNT)].map((_, index) => (
        <View key={index} style={styles.dataRow}>
          <ShimmerPlaceholder style={[styles.dataCell, { flex: 2.5 }]} shimmerColors={ShimmerColors} />
          <ShimmerPlaceholder style={[styles.dataCell, { flex: 1.5 }]} shimmerColors={ShimmerColors} />
          <ShimmerPlaceholder style={[styles.dataCell, { flex: 1.8 }]} shimmerColors={ShimmerColors} />
          <ShimmerPlaceholder style={[styles.dataCell, { flex: 2 }]} shimmerColors={ShimmerColors} />
          <ShimmerPlaceholder style={[styles.dataCell, { flex: 1 }]} shimmerColors={ShimmerColors} />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    paddingBottom: 8,
  },
  headerBackground: {
    flexDirection: 'row',
    backgroundColor: Colors.primary_shades_bg_5, // Match the actual table header
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  headerCell: {
    height: 20,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  dataCell: {
    height: 16,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});

export default BusinessDetailsShimmer;
