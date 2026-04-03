import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const CommonDiscountShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.cardHeaderGradient}>
          <View style={styles.headerContainer}>
            <View style={styles.dealerContainer}>
              <View style={styles.businessIconContainer}>
                <View
                  style={styles.businessIconBackground}>
                  <ShimmerPlaceholder
                    style={styles.businessIconShimmer}
                    shimmerColors={ShimmerHeaderColors}
                  />
                </View>
              </View>
              <ShimmerPlaceholder
                style={styles.generalTitleShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </View>
        </LinearGradient>
        <View style={styles.detailsSection}>
          <View style={styles.others}>
            <View style={styles.dropdownContainer}>
              <ShimmerPlaceholder
                style={styles.dropdownShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
            <View style={styles.buttons}>
              <ShimmerPlaceholder
                style={[styles.iconButtonShimmer, styles.iconButtonRedShimmer]}
                shimmerColors={[
                  Colors.RedColor + '15',
                  Colors.RedColor + '40',
                  Colors.RedColor + '15',
                ]}
              />
              <ShimmerPlaceholder
                style={styles.discountValueShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={[
                  styles.iconButtonShimmer,
                  styles.iconButtonGreenShimmer,
                ]}
                shimmerColors={[
                  Colors.GreenColor + '15',
                  Colors.GreenColor + '40',
                  Colors.GreenColor + '15',
                ]}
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
    marginBottom: 10,
  },
  cardHeaderGradient: {
    borderRadius: 8,
    minHeight: 48,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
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
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  businessIconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  generalTitleShimmer: {
    width: 160,
    height: 18,
    borderRadius: 4,
  },
  detailsSection: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  others: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  dropdownContainer: {
    flex: 1,
    marginRight: 12,
  },
  dropdownShimmer: {
    width: '100%',
    height: 36,
    borderRadius: 8,
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButtonShimmer: {
    width: 30,
    height: 30,
    borderRadius: 18,
    marginHorizontal: 2,
  },
  iconButtonRedShimmer: {
    backgroundColor: Colors.RedColor + '15',
  },
  iconButtonGreenShimmer: {
    backgroundColor: Colors.GreenColor + '15',
  },
  discountValueShimmer: {
    width: 32,
    height: 14,
    borderRadius: 3,
    marginHorizontal: 2,
  },
});

export default CommonDiscountShimmer;
