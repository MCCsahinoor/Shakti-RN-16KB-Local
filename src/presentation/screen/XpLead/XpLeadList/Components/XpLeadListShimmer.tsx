import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

// Header Section Shimmer
const HeaderShimmer = () => (
  <View style={styles.header}>
    <View style={styles.headerLeft}>
      <ShimmerPlaceholder
        style={styles.shimmerIcon}
        shimmerColors={[
          Colors.full_white + '40',
          Colors.full_white + '70',
          Colors.full_white + '40',
        ]}
      />
      <ShimmerPlaceholder
        style={styles.shimmerLeadId}
        shimmerColors={[
          Colors.full_white + '40',
          Colors.full_white + '70',
          Colors.full_white + '40',
        ]}
      />
    </View>
    <ShimmerPlaceholder
      style={styles.shimmerCallButton}
      shimmerColors={[
        Colors.full_white + '40',
        Colors.full_white + '70',
        Colors.full_white + '40',
      ]}
    />
  </View>
);

// Detail Row Shimmer
const DetailRowShimmer = () => (
  <View style={styles.detailRow}>
    <ShimmerPlaceholder
      style={styles.shimmerIcon}
      shimmerColors={ShimmerColors}
    />
    <View style={styles.detailContent}>
      <ShimmerPlaceholder
        style={styles.shimmerLabel}
        shimmerColors={ShimmerColors}
      />
      <ShimmerPlaceholder
        style={styles.shimmerValue}
        shimmerColors={ShimmerColors}
      />
    </View>
  </View>
);

// Status Item Shimmer
const StatusItemShimmer = () => (
  <View style={styles.statusItem}>
    <ShimmerPlaceholder
      style={styles.shimmerStatusIcon}
      shimmerColors={ShimmerColors}
    />
    <View style={styles.statusContent}>
      <ShimmerPlaceholder
        style={styles.shimmerLabel}
        shimmerColors={ShimmerColors}
      />
      <ShimmerPlaceholder
        style={styles.shimmerStatusValue}
        shimmerColors={ShimmerColors}
      />
    </View>
  </View>
);

// Content Section Shimmer
const ContentShimmer = () => (
  <View style={styles.content}>
    {/* Contact, Painter, Address */}
    {[1, 2, 3].map(index => (
      <DetailRowShimmer key={index} />
    ))}

    {/* Status Grid */}
    <View style={styles.statusGrid}>
      {/* Row 1 */}
      <View style={styles.statusRow}>
        <StatusItemShimmer />
        <StatusItemShimmer />
      </View>
      {/* Row 2 */}
      <View style={styles.statusRow}>
        <StatusItemShimmer />
        <StatusItemShimmer />
      </View>
    </View>
  </View>
);

// Main Shimmer Component
const XpLeadListShimmer = () => {
  return (
    <View style={styles.container}>
      <CustomCards>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerGradient}>
          <HeaderShimmer />
        </LinearGradient>
        <ContentShimmer />
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  headerGradient: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  shimmerIcon: {
    width: 14,
    height: 14,
    borderRadius: 4,
    marginRight: 6,
  },
  shimmerLeadId: {
    width: 100,
    height: 14,
    borderRadius: 4,
  },
  shimmerCallButton: {
    width: 55,
    height: 22,
    borderRadius: 16,
  },
  content: {
    padding: 10,
    backgroundColor: Colors.full_white,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_gray + '15',
  },
  detailContent: {
    flex: 1,
    marginLeft: 8,
  },
  shimmerLabel: {
    width: 70,
    height: 10,
    borderRadius: 4,
    marginBottom: 2,
  },
  shimmerValue: {
    width: '100%',
    height: 13,
    borderRadius: 4,
  },
  statusGrid: {
    marginTop: 0,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  statusItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 6,
    backgroundColor: Colors.color_gray + '08',
    borderRadius: 6,
  },
  statusContent: {
    flex: 1,
    marginLeft: 6,
  },
  shimmerStatusIcon: {
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  shimmerStatusValue: {
    width: '80%',
    height: 13,
    borderRadius: 4,
  },
  shimmerButton: {
    width: '100%',
    height: 30,
    borderRadius: 6,
    marginTop: 2,
  },
});

export default XpLeadListShimmer;
