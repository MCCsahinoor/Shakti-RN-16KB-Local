import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const CustomDashboardShimmer = () => {
  const kpiColors = [
    Colors.primary_shades_bg_2,
    Colors.GreenColor,
    Colors.color_yellow,
    Colors.color_purple,
  ];

  const renderChip = () => (
    <ShimmerPlaceholder
      style={styles.totalChip}
      shimmerColors={[
        Colors.GreenColor + '20',
        Colors.GreenColor + '60',
        Colors.GreenColor + '20',
      ]}
    />
  );

  const renderKpiCard = (color: string, key: number) => (
    <View
      key={key}
      style={[styles.kpiCardContainer, {borderColor: color + '20'}]}>
      <View style={[styles.kpiAccentStrip, {backgroundColor: color}]} />
      <View style={styles.kpiInner}>
        <ShimmerPlaceholder
          style={[styles.kpiIconBadge]}
          shimmerColors={[color + '15', color + '60', color + '15']}
        />
        <ShimmerPlaceholder
          style={styles.kpiValue}
          shimmerColors={[color + '20', color + '70', color + '20']}
        />
        <ShimmerPlaceholder
          style={styles.kpiLabel}
          shimmerColors={[color + '15', color + '50', color + '15']}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.wrapper}>
      {/* Total Job Value - modern card skeleton */}
      <View style={styles.totalJobCard}>
        <View style={styles.totalHeaderRow}>
          <ShimmerPlaceholder
            style={styles.totalLabel}
            shimmerColors={[
              Colors.primary_shades_bg_5 + '20',
              Colors.primary_shades_bg_5 + '60',
              Colors.primary_shades_bg_5 + '20',
            ]}
          />
          {renderChip()}
        </View>
        <ShimmerPlaceholder
          style={styles.totalAmount}
          shimmerColors={[
            Colors.primary_shades_bg_5 + '20',
            Colors.primary_shades_bg_5 + '70',
            Colors.primary_shades_bg_5 + '20',
          ]}
        />
      </View>

      {/* Toggle header skeleton */}
      <View style={styles.toggleHeaderContainer}>
        <ShimmerPlaceholder
          style={styles.toggleTitle}
          shimmerColors={[
            Colors.primary_shades_bg_5 + '20',
            Colors.primary_shades_bg_5 + '60',
            Colors.primary_shades_bg_5 + '20',
          ]}
        />
        <View style={styles.toggleIcons}>
          <ShimmerPlaceholder
            style={styles.toggleIcon}
            shimmerColors={[
              Colors.primary_shades_bg_5 + '10',
              Colors.primary_shades_bg_5 + '40',
              Colors.primary_shades_bg_5 + '10',
            ]}
          />
          <ShimmerPlaceholder
            style={styles.toggleIcon}
            shimmerColors={[
              Colors.primary_shades_bg_5 + '10',
              Colors.primary_shades_bg_5 + '40',
              Colors.primary_shades_bg_5 + '10',
            ]}
          />
        </View>
      </View>

      {/* KPI grid skeleton */}
      <View style={styles.kpiGrid}>
        {kpiColors.map((color, idx) => renderKpiCard(color, idx))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: 16,
  },
  totalJobCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_6,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: Colors.full_white,
    marginBottom: 8,
  },
  totalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    width: 140,
    height: 14,
    borderRadius: 6,
  },
  totalChip: {
    width: 64,
    height: 22,
    borderRadius: 16,
  },
  totalAmount: {
    width: 120,
    height: 20,
    borderRadius: 6,
  },
  toggleHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 4,
  },
  toggleTitle: {
    width: 160,
    height: 16,
    borderRadius: 6,
  },
  toggleIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginLeft: 10,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  kpiCardContainer: {
    width: '48%',
    marginBottom: 12,
    borderWidth: 1.5,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: Colors.full_white,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    position: 'relative',
  },
  kpiAccentStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  kpiInner: {
    paddingLeft: 6,
  },
  kpiIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginBottom: 6,
  },
  kpiValue: {
    width: 70,
    height: 16,
    borderRadius: 6,
    marginBottom: 4,
  },
  kpiLabel: {
    width: 90,
    height: 12,
    borderRadius: 6,
  },
});

export default CustomDashboardShimmer;
