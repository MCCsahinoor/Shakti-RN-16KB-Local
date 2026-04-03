import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const InfluencerSiteApprovalItemShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.nextIconContainer}>
              <ShimmerPlaceholder
                style={styles.nextIconBackgroundShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
            <View style={styles.siteIdContainer}>
              <ShimmerPlaceholder
                style={styles.siteIdShimmer}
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

        <View style={styles.detailsContainer}>
          <View style={styles.detailsGrid}>
            {/* Site Name - Full Width */}
            <View style={[styles.detailItem, styles.fullWidth]}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View style={styles.siteContainer}>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.siteValueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
            {/* Other detail items - 4 items total */}
            {[1, 2, 3, 4].map((_, index) => (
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

          {/* Action Buttons Placeholder */}
          <View style={styles.buttonContainer}>
            <View style={styles.buttonWrapper}>
              <ShimmerPlaceholder
                style={styles.buttonShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <ShimmerPlaceholder
                style={styles.buttonShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      </CustomCards>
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
    shadowOffset: {width: 0, height: 2},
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
  siteIdContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  nextIconContainer: {
    marginLeft: 3,
    marginRight: 3,
  },
  nextIconBackgroundShimmer: {
    width: 30,
    height: 30,
    borderRadius: 100,
  },
  siteIdShimmer: {
    width: 140,
    height: 18,
    borderRadius: 4,
  },
  badgeShimmer: {
    width: 80,
    height: 22,
    borderRadius: 12,
  },
  detailsContainer: {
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
    marginRight: 8,
    marginTop: 2,
  },
  labelShimmer: {
    width: 80,
    height: 14,
    borderRadius: 4,
    marginBottom: 4,
  },
  valueShimmer: {
    width: 100,
    height: 16,
    borderRadius: 4,
  },
  siteContainer: {
    flex: 1,
  },
  siteValueShimmer: {
    width: '90%',
    height: 16,
    borderRadius: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 8,
  },
  buttonWrapper: {
    flex: 1,
  },
  buttonShimmer: {
    height: 30,
    width: '100%',
    borderRadius: 8,
  },
});

export default InfluencerSiteApprovalItemShimmer;
