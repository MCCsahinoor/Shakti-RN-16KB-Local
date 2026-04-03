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

const ShopMeetDetailsShimmer = () => {
  return (
    <View style={styles.container}>
      {/* Header Card Shimmer */}
      <View style={styles.headerCardWrapper}>
        <CustomCards>
          {/* Premium Header with Gradient */}
          <LinearGradient
            style={styles.premiumHeaderGradient}
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
            <View style={styles.premiumHeaderContent}>
              <View style={styles.premiumMeetIdSection}>
                <ShimmerPlaceholder
                  style={styles.iconShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
                <View style={styles.meetIdTextContainer}>
                  <ShimmerPlaceholder
                    style={styles.meetIdLabelShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.meetIdValueShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </View>
              <View style={styles.premiumStatusContainer}>
                <ShimmerPlaceholder
                  style={styles.premiumBadgeShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
            </View>
          </LinearGradient>

          {/* Content Section */}
          <View style={styles.premiumContentSection}>
            {/* Date and Type Row */}
            <View style={styles.premiumDateTypeRow}>
              <View style={styles.premiumDateContainer}>
                <ShimmerPlaceholder
                  style={styles.dateIconShimmer}
                  shimmerColors={ShimmerColors}
                />
                <View>
                  <ShimmerPlaceholder
                    style={styles.dateLabelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.dateValueShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
              </View>
              <View style={styles.meetTypeContainer}>
                <ShimmerPlaceholder
                  style={styles.meetTypeLabelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.meetTypeValueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>

            {/* Details Grid */}
            <View style={styles.detailsGrid}>
              {[1, 2, 3].map((_, index) => (
                <View key={index} style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <ShimmerPlaceholder
                      style={styles.detailLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.detailValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    {index === 1 && (
                      <ShimmerPlaceholder
                        style={styles.detailSubValueShimmer}
                        shimmerColors={ShimmerColors}
                      />
                    )}
                  </View>
                </View>
              ))}
            </View>

            {/* Premium Stats Cards */}
            <View style={styles.premiumStatsContainer}>
              {[1, 2, 3].map((_, index) => (
                <View key={index} style={styles.premiumStatCard}>
                  <ShimmerPlaceholder
                    style={styles.statIconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View style={styles.statContent}>
                    <ShimmerPlaceholder
                      style={styles.premiumStatValueShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.premiumStatLabelShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </CustomCards>
      </View>

      {/* Accordion Sections Shimmer */}
      {[1, 2, 3, 4, 5, 6].map((_, index) => (
        <View key={index} style={styles.cardContainer}>
          <View style={styles.accordionTouchable}>
            <LinearGradient
              style={styles.accordionGradient}
              colors={[Colors.GreenColor, Colors.color_dark_green]}>
              <View style={styles.accordionHeader}>
                <View style={styles.accordionTitleContainer}>
                  <ShimmerPlaceholder
                    style={styles.accordionIconShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.accordionTitleShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
                <View style={styles.accordionArrowContainer}>
                  <ShimmerPlaceholder
                    style={styles.accordionArrowShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 24,
  },
  headerCardWrapper: {
    marginBottom: 8,
  },
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 6,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.13,
    shadowRadius: 12,
    borderWidth: 0,
  },
  premiumHeaderGradient: {
    borderRadius: 8,
  },
  premiumHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  premiumMeetIdSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconShimmer: {
    width: 24,
    height: 24,
    borderRadius: 6,
    marginRight: 6,
  },
  meetIdTextContainer: {
    flex: 1,
  },
  meetIdLabelShimmer: {
    width: 50,
    height: 12,
    borderRadius: 4,
    marginBottom: 2,
  },
  meetIdValueShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  premiumStatusContainer: {
    alignItems: 'flex-end',
  },
  premiumBadgeShimmer: {
    width: 80,
    height: 24,
    borderRadius: 16,
  },
  premiumContentSection: {
    padding: 8,
  },
  premiumDateTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray + '50',
  },
  premiumDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateIconShimmer: {
    width: 20,
    height: 20,
    borderRadius: 5,
    marginRight: 6,
  },
  dateLabelShimmer: {
    width: 70,
    height: 12,
    borderRadius: 4,
    marginBottom: 2,
  },
  dateValueShimmer: {
    width: 90,
    height: 14,
    borderRadius: 4,
  },
  meetTypeContainer: {
    alignItems: 'flex-end',
  },
  meetTypeLabelShimmer: {
    width: 30,
    height: 12,
    borderRadius: 4,
    marginBottom: 2,
  },
  meetTypeValueShimmer: {
    width: 40,
    height: 14,
    borderRadius: 4,
  },
  detailsGrid: {
    marginBottom: 8,
  },
  detailRow: {
    marginBottom: 6,
  },
  detailItem: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 6,
    padding: 6,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_5,
  },
  detailLabelShimmer: {
    width: 60,
    height: 12,
    borderRadius: 4,
    marginBottom: 4,
  },
  detailValueShimmer: {
    width: 140,
    height: 14,
    borderRadius: 4,
  },
  detailSubValueShimmer: {
    width: 100,
    height: 12,
    borderRadius: 4,
    marginTop: 2,
  },
  premiumStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  premiumStatCard: {
    flex: 1,
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  statIconShimmer: {
    width: 20,
    height: 20,
    borderRadius: 6,
    marginBottom: 3,
  },
  statContent: {
    alignItems: 'center',
  },
  premiumStatValueShimmer: {
    width: 40,
    height: 16,
    borderRadius: 4,
    marginBottom: 2,
  },
  premiumStatLabelShimmer: {
    width: 50,
    height: 12,
    borderRadius: 4,
  },
  accordionTouchable: {
    flex: 1,
  },
  accordionGradient: {
    borderRadius: 10,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  accordionTitleShimmer: {
    width: 200,
    height: 16,
    borderRadius: 4,
  },
  accordionArrowContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 16,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionArrowShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
});

export default ShopMeetDetailsShimmer;
