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

const CCDistMappingListShimmer = () => (
  <View style={styles.shimmerCardContainer}>
    <View style={styles.shimmerCard}>
      {/* Header Shimmer */}
      <LinearGradient
        style={styles.shimmerCardHeader}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}>
        <View style={styles.shimmerHeaderContent}>
          <View style={styles.shimmerDealerInfo}>
            <ShimmerPlaceholder
              style={styles.shimmerStoreIcon}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerDealerName}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
          <ShimmerPlaceholder
            style={styles.shimmerArrowButton}
            shimmerColors={ShimmerHeaderColors}
          />
        </View>
      </LinearGradient>

      {/* Body Shimmer */}
      <View style={styles.shimmerCardBody}>
        {/* Address and Contact Info */}
        <View style={styles.shimmerInfoContainer}>
          <View style={styles.shimmerInfoItem}>
            <ShimmerPlaceholder
              style={styles.shimmerInfoIcon}
              shimmerColors={ShimmerColors}
            />
            <View style={styles.shimmerInfoContent}>
              <ShimmerPlaceholder
                style={styles.shimmerInfoLabel}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerInfoValue}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>

          <ShimmerPlaceholder
            style={styles.shimmerInfoDivider}
            shimmerColors={ShimmerColors}
          />

          <View style={styles.shimmerInfoItem}>
            <ShimmerPlaceholder
              style={styles.shimmerInfoIcon}
              shimmerColors={ShimmerColors}
            />
            <View style={styles.shimmerInfoContent}>
              <ShimmerPlaceholder
                style={styles.shimmerInfoLabel}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerInfoValue}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>

        {/* Action Buttons Shimmer */}
        <View style={styles.shimmerActionButtonsContainer}>
          <View style={styles.shimmerButtonRow}>
            <ShimmerPlaceholder
              style={styles.shimmerActionButton}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerActionButton}
              shimmerColors={ShimmerColors}
            />
          </View>
        </View>
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  shimmerCardContainer: {
    marginHorizontal: 10,
    marginVertical: 6,
  },
  shimmerCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    elevation: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  shimmerCardHeader: {
    borderRadius: 8,
  },
  shimmerHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  shimmerDealerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  shimmerStoreIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.full_white + '30',
    marginRight: 8,
  },
  shimmerDealerName: {
    width: 120,
    height: 15,
    borderRadius: 4,
    backgroundColor: Colors.full_white + '30',
  },
  shimmerArrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
  },
  shimmerCardBody: {
    padding: 16,
  },
  shimmerInfoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  shimmerInfoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  shimmerInfoIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginRight: 12,
  },
  shimmerInfoContent: {
    flex: 1,
  },
  shimmerInfoLabel: {
    width: '60%',
    height: 10,
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginBottom: 4,
  },
  shimmerInfoValue: {
    width: '90%',
    height: 12,
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    lineHeight: 18,
  },
  shimmerInfoDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginHorizontal: 16,
  },
  shimmerActionButtonsContainer: {
    marginTop: 12,
    paddingTop: 12,
  },
  shimmerButtonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shimmerActionButton: {
    flex: 1,
    height: 32,
    borderRadius: 20,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
});

export default CCDistMappingListShimmer;
