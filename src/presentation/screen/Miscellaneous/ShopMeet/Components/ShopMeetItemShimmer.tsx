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

const ShopMeetItemShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.meetIdContainer}>
              <ShimmerPlaceholder
                style={styles.meetIdShimmer}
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
            {/* Retailer - Full Width */}
            <View style={[styles.detailItem, styles.fullWidth]}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View style={styles.retailerContainer}>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.retailerValueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
            {/* Other detail items - 6 items total */}
            {[1, 2, 3, 4, 5, 6].map((_, index) => (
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

          {/* CN Amount Section */}
          <View style={styles.cnAmountSection}>
            <View style={styles.cnAmountContainer}>
              <ShimmerPlaceholder
                style={styles.cnAmountLabelShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.cnAmountValueShimmer}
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
  meetIdContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meetIdShimmer: {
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
  retailerContainer: {
    flex: 1,
  },
  retailerValueShimmer: {
    width: '90%',
    height: 16,
    borderRadius: 4,
  },
  cnAmountSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  cnAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.GreenColor + '10',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.GreenColor + '20',
  },
  cnAmountLabelShimmer: {
    width: 100,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  cnAmountValueShimmer: {
    width: 120,
    height: 20,
    borderRadius: 4,
  },
});

export default ShopMeetItemShimmer;
