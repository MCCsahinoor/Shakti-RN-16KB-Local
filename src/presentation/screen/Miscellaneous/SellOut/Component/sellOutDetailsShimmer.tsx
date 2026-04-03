import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

//

const SellOutDetailsShimmer = () => {
  return (
    <View style={styles.simpleCard}>
      {/* Header shimmer with parameter name and status icon */}
      <View style={styles.simpleHeader}>
        <ShimmerPlaceholder
          style={styles.parameterNameShimmer}
          shimmerColors={ShimmerColors}
        />
        <ShimmerPlaceholder
          style={styles.statusIconShimmer}
          shimmerColors={ShimmerColors}
        />
      </View>

      {/* Divider line */}
      <View style={styles.headerDivider} />

      {/* Data row with three columns */}
      <View style={styles.dataRow}>
        <View style={styles.dataColumn}>
          <ShimmerPlaceholder
            style={styles.labelShimmer}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.valueShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>

        <View style={styles.columnDivider} />

        <View style={styles.dataColumn}>
          <ShimmerPlaceholder
            style={styles.labelShimmer}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.valueShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>

        <View style={styles.columnDivider} />

        <View style={styles.dataColumn}>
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
  );
};

const styles = StyleSheet.create({
  simpleCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 12,
    padding: 16,
    shadowColor: Colors.color_gray,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_4,
  },
  simpleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 8,
  },
  parameterNameShimmer: {
    width: '70%',
    height: 16,
    borderRadius: 4,
  },
  statusIconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  headerDivider: {
    height: 1,
    backgroundColor: Colors.primary_tints_bg_8,
    marginBottom: 12,
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dataColumn: {
    flex: 1,
    alignItems: 'center',
  },
  columnDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.primary_tints_bg_8,
    marginHorizontal: 8,
  },
  labelShimmer: {
    width: '60%',
    height: 12,
    borderRadius: 3,
    marginBottom: 4,
  },
  valueShimmer: {
    width: '80%',
    height: 18,
    borderRadius: 4,
  },
});

export default SellOutDetailsShimmer;
