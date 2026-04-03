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

const ComplaintTrackingShimmer = () => {
  return (
    <View style={styles.wrapper}>
      {/* Complaint Details Card */}
      <CustomCards>
        <LinearGradient
          style={{ borderRadius: 8 }}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.idContainer}>
              <ShimmerPlaceholder
                style={styles.iconShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.idShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
            <View style={styles.statusContainer}>
              <ShimmerPlaceholder
                style={styles.badgeShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            {[1, 2, 3, 4, 5].map((_, index) => (
              <View
                key={index}
                style={[
                  styles.detailItem,
                  index % 2 === 1 && styles.fullWidth,
                ]}>
                <ShimmerPlaceholder
                  style={styles.detailIconShimmer}
                  shimmerColors={ShimmerColors}
                />
                <View>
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
            ))}
          </View>
        </View>
      </CustomCards>

      {/* Tracking Section */}
      <View style={styles.trackingSection}>
        <ShimmerPlaceholder
          style={styles.trackingTitleShimmer}
          shimmerColors={ShimmerColors}
        />
        <View style={styles.trackingContainer}>
          {/* Engineer Card Shimmer */}
          <CustomCards>
            <LinearGradient
              style={styles.trackerHeader}
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
              <View style={styles.trackerHeaderContent}>
                <ShimmerPlaceholder
                  style={styles.headerIconShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
                <ShimmerPlaceholder
                  style={styles.trackerTitleShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
            </LinearGradient>
            <View style={styles.trackerContent}>
              {[1, 2].map((_, index) => (
                <View key={index} style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
                    <ShimmerPlaceholder
                      style={styles.labelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              ))}
            </View>
          </CustomCards>

          {/* Visit Card Shimmer */}
          <CustomCards>
            <LinearGradient
              style={styles.trackerHeader}
              colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
              <View style={styles.trackerHeaderContent}>
                <ShimmerPlaceholder
                  style={styles.headerIconShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
                <ShimmerPlaceholder
                  style={styles.trackerTitleShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
            </LinearGradient>
            <View style={styles.trackerContent}>
              {[1, 2].map((_, index) => (
                <View key={index} style={styles.detailItem}>
                  <ShimmerPlaceholder
                    style={styles.detailIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View>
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
              ))}
            </View>
          </CustomCards>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
    marginTop: 2,
  },
  idShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeShimmer: {
    width: 80,
    height: 24,
    borderRadius: 12,
  },
  contentContainer: {
    padding: 8,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
  },
  detailIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
    marginTop: 2,
  },
  labelShimmer: {
    width: 80,
    height: 16,
    borderRadius: 4,
    marginBottom: 4,
  },
  valueShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  trackingSection: {
    marginTop: 16,
  },
  trackingTitleShimmer: {
    width: 100,
    height: 24,
    borderRadius: 4,
    marginBottom: 16,
  },
  trackingContainer: {
    gap: 12,
  },
  trackerCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  trackerHeader: {
    borderRadius: 8,
  },
  trackerHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  headerIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  trackerTitleShimmer: {
    width: 140,
    height: 16,
    borderRadius: 4,
  },
  trackerContent: {
    padding: 8,
  },
});

export default ComplaintTrackingShimmer;
