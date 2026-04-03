import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerHeaderColors,
  ShimmerColors,
} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const BillingInfoShimmer = () => {
  return (
    <View style={styles.shimmerContainer}>
      <CustomCards>
        <View style={styles.cardContent}>
          {/* Header Shimmer */}
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.cardHeaderGradient}>
            <View style={styles.headerContainer}>
              <View style={styles.dealerContainer}>
                <View style={styles.businessIconContainer}>
                  <View style={styles.businessIconBackground}>
                    <ShimmerPlaceholder
                      style={styles.shimmerIcon}
                      shimmerColors={ShimmerHeaderColors}
                    />
                  </View>
                </View>
                <ShimmerPlaceholder
                  style={styles.shimmerText}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
              <View style={styles.statusContainer}>
                <ShimmerPlaceholder
                  style={styles.shimmerStatusLabel}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
              <View style={styles.nextIconContainer}>
                <View style={styles.nextIconBackground}>
                  <ShimmerPlaceholder
                    style={styles.shimmerIcon}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Details Shimmer */}
          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <View style={styles.detailIconContainer}>
                  <ShimmerPlaceholder
                    style={styles.shimmerIcon}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <View style={styles.detailTextContainer}>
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
              <View style={styles.detailItem}>
                <View style={styles.detailIconContainer}>
                  <ShimmerPlaceholder
                    style={styles.shimmerIcon}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <View style={styles.detailTextContainer}>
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
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerContainer: {
    marginBottom: 12,
    borderRadius: 8,
  },
  cardContent: {
    padding: 0,
  },
  cardHeaderGradient: {
    borderRadius: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  dealerContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  businessIconContainer: {
    marginRight: 8,
  },
  businessIconBackground: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  statusContainer: {
    flex: 2,
    alignItems: 'center',
  },
  nextIconContainer: {
    marginRight: -3,
  },
  nextIconBackground: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  detailsSection: {
    padding: 12,
  },
  detailRow: {
    flexDirection: 'row',
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  detailIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  detailTextContainer: {
    flex: 1,
  },
  shimmerIcon: {
    height: 14,
    width: 14,
    borderRadius: 7,
  },
  shimmerText: {
    height: 12,
    width: '80%',
    borderRadius: 6,
    marginLeft: 8,
  },
  shimmerStatusLabel: {
    height: 20,
    width: 20,
    borderRadius: 10,
  },
  shimmerLabel: {
    height: 8,
    width: 40,
    borderRadius: 4,
    marginTop: 4,
  },
  shimmerValue: {
    height: 10,
    width: '60%',
    borderRadius: 5,
    marginTop: 2,
  },
});

export default BillingInfoShimmer;
