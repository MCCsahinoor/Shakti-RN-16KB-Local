import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

// Retailer Details Header Shimmer
export const RetailerDetailsHeaderShimmer = () => {
  return (
    <CustomCards style={styles.cardBox}>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.retailerGradient}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.retailerContent}>
          <ShimmerPlaceholder
            style={styles.retailerIconShimmer}
            shimmerColors={ShimmerHeaderColors}
          />
          <ShimmerPlaceholder
            style={styles.retailerTextShimmer}
            shimmerColors={ShimmerHeaderColors}
          />
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

// Cart Item Shimmer
export const CartItemShimmer = () => {
  return (
    <View style={styles.cartItemWrapper}>
      <CustomCards>
        <View style={styles.cartItemContainer}>
          {/* Left Section - Product Info */}
          <View style={styles.leftSection}>
            <View style={styles.productHeader}>
              <ShimmerPlaceholder
                style={styles.productIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.skuDescriptionShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>

            <View style={styles.productDetails}>
              <View style={styles.skuInfoRow}>
                <ShimmerPlaceholder
                  style={styles.skuCodeLabelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.skuCodeShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>

              <View style={styles.priceRow}>
                <View style={styles.priceInfo}>
                  <ShimmerPlaceholder
                    style={styles.priceLabelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.priceValueShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>

                <View style={styles.gstInfo}>
                  <ShimmerPlaceholder
                    style={styles.gstLabelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.gstValueShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Right Section - Quantity and Total */}
          <View style={styles.rightSection}>
            <View style={styles.quantityContainer}>
              <ShimmerPlaceholder
                style={styles.quantityLabelShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.quantityBoxShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>

            <View style={styles.totalContainer}>
              <ShimmerPlaceholder
                style={styles.totalLabelShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.totalValueShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

// Main Invoice History Details Shimmer Component
const InvoiceHistoryDetailsShimmer = () => {
  return (
    <View style={styles.container}>
      <CartItemShimmer />
      <CartItemShimmer />
      <CartItemShimmer />
      <CartItemShimmer />
      <CartItemShimmer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  // Retailer Header Styles
  cardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 6,
    overflow: 'hidden',
  },
  retailerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 55,
    position: 'relative',
  },
  premiumPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -15,
    right: -15,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '15%',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.full_white + '12',
  },
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  retailerIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 10,
  },
  retailerTextShimmer: {
    height: 14,
    borderRadius: 7,
    flex: 1,
  },
  // Cart Item Styles
  cartItemWrapper: {
    marginBottom: 12,
  },
  cartItemContainer: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSection: {
    flex: 1,
    marginRight: 16,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  productIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
    marginTop: 2,
  },
  skuDescriptionShimmer: {
    height: 20,
    borderRadius: 10,
    flex: 1,
  },
  productDetails: {
    marginLeft: 24,
  },
  skuInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  skuCodeLabelShimmer: {
    width: 30,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  skuCodeShimmer: {
    width: 80,
    height: 12,
    borderRadius: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceLabelShimmer: {
    width: 40,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  priceValueShimmer: {
    width: 60,
    height: 13,
    borderRadius: 6,
  },
  gstInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gstLabelShimmer: {
    width: 25,
    height: 12,
    borderRadius: 6,
    marginRight: 4,
  },
  gstValueShimmer: {
    width: 35,
    height: 12,
    borderRadius: 6,
  },
  rightSection: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  quantityContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  quantityLabelShimmer: {
    width: 25,
    height: 11,
    borderRadius: 5,
    marginBottom: 4,
  },
  quantityBoxShimmer: {
    width: 50,
    height: 28,
    borderRadius: 6,
  },
  totalContainer: {
    alignItems: 'center',
  },
  totalLabelShimmer: {
    width: 30,
    height: 11,
    borderRadius: 5,
    marginBottom: 4,
  },
  totalValueShimmer: {
    width: 70,
    height: 14,
    borderRadius: 7,
  },
});

export default InvoiceHistoryDetailsShimmer;
