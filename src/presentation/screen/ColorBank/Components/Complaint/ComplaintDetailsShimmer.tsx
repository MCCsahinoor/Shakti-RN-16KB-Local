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

const ComplaintDetailsShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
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
            {/* Depot */}
            <View style={styles.detailItem}>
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

            {/* Dealer */}
            <View style={[styles.detailItem, styles.fullWidth]}>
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

            {/* Defect In */}
            <View style={[styles.detailItem, styles.fullWidth]}>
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

            {/* Defect Type */}
            <View style={[styles.detailItem, styles.fullWidth]}>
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

            {/* Complaint On */}
            <View style={styles.detailItem}>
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

            {/* Closed On */}
            <View style={styles.detailItem}>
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
          </View>

          {/* Rating Section */}
          <View style={styles.ratingContainer}>
            <LinearGradient
              colors={[Colors.primary_tints_bg_7, Colors.primary_tints_bg_10]}
              style={styles.ratingGradient}>
              <View style={styles.ratingContent}>
                <View style={styles.ratingHeader}>
                  <ShimmerPlaceholder
                    style={styles.ratingTitleShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <View style={styles.ratingRow}>
                  <ShimmerPlaceholder
                    style={styles.ratingStarsShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.ratingTextShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Track Button */}
          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <View style={styles.buttonContainer}>
                <ShimmerPlaceholder
                  style={styles.buttonShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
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
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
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
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 5,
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
  ratingContainer: {
    marginVertical: 12,
    position: 'relative',
    zIndex: 1,
  },
  ratingGradient: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  ratingContent: {
    padding: 12,
  },
  ratingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingTitleShimmer: {
    width: 150,
    height: 16,
    borderRadius: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingStarsShimmer: {
    width: 120,
    height: 24,
    borderRadius: 4,
  },
  ratingTextShimmer: {
    width: 100,
    height: 24,
    borderRadius: 12,
  },
  actionButtonsContainer: {
    marginTop: 'auto',
    paddingTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  buttonShimmer: {
    width: '100%',
    height: 36,
    borderRadius: 6,
  },
});

export default ComplaintDetailsShimmer;
