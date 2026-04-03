import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const HeaderShimmer = () => (
  <View style={styles.headerCardBox}>
    <LinearGradient
      colors={[
        Colors.primary_shades_bg_1,
        Colors.primary_shades_bg_3,
        Colors.primary_shades_bg_5,
      ]}
      style={styles.headerGradient}>
      <View style={styles.premiumPattern}>
        <View style={styles.patternCircle1} />
        <View style={styles.patternCircle2} />
        <View style={styles.patternCircle3} />
      </View>
      <View style={styles.headerContentRow}>
        <ShimmerPlaceholder
          style={styles.headerIcon}
          shimmerColors={ShimmerHeaderColors}
        />
        <View style={styles.headerInfoCol}>
          <ShimmerPlaceholder
            style={styles.headerDealerSubtitle}
            shimmerColors={ShimmerHeaderColors}
          />
          <View style={styles.headerDetailsRow}>
            <ShimmerPlaceholder
              style={styles.headerDetailLabel}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.headerDetailValue}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.headerDetailLabel}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.headerDetailValue}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
        </View>
      </View>
    </LinearGradient>
  </View>
);

export const CartItemShimmer = () => (
  <View style={styles.skuItemContainer}>
    <CustomCards>
      <View style={styles.skuItemContent}>
        <View style={styles.leftSide}>
          <View style={styles.skuHeader}>
            <ShimmerPlaceholder
              style={styles.skuTitleShimmer}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.skuCodeShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>
          <View style={styles.skuDetails}>
            <View style={styles.detailRow}>
              <ShimmerPlaceholder
                style={styles.stockShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.priceShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
        <View style={styles.rightSide}>
          <View style={styles.quantityContainer}>
            <ShimmerPlaceholder
              style={styles.quantityButtonShimmer}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.quantityInputShimmer}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.quantityButtonShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>
        </View>
      </View>
    </CustomCards>
  </View>
);

const CCDistDespatchDetailsShimmer = () => (
  <View style={{ flex: 1 }}>
    <HeaderShimmer />
    {[...Array(4)].map((_, i) => (
      <CartItemShimmer key={i} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  headerCardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 2,
    overflow: 'hidden',
  },
  headerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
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
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '20%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '12',
  },
  headerContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    zIndex: 2,
    paddingVertical: 18,
    paddingHorizontal: 18,
  },
  headerIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 14,
  },
  headerInfoCol: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  headerDealerSubtitle: {
    height: 16,
    borderRadius: 8,
    marginBottom: 2,
    width: 120,
  },
  headerDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  headerDetailLabel: {
    height: 12,
    borderRadius: 6,
    width: 60,
    marginRight: 4,
  },
  headerDetailValue: {
    height: 12,
    borderRadius: 6,
    width: 40,
    marginRight: 8,
  },
  skuItemContainer: {
    marginVertical: 12,
    marginHorizontal: 10,
  },
  skuItemContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skuHeader: {
    marginBottom: 6,
  },
  skuTitleShimmer: {
    height: 20,
    borderRadius: 4,
    marginBottom: 4,
    width: '85%',
  },
  skuCodeShimmer: {
    height: 18,
    borderRadius: 4,
    width: '40%',
  },
  skuDetails: {
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stockShimmer: {
    height: 18,
    borderRadius: 4,
    width: '35%',
  },
  priceShimmer: {
    height: 18,
    borderRadius: 4,
    width: '25%',
  },
  quantityButtonShimmer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  quantityInputShimmer: {
    width: 40,
    height: 36,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  rightSide: {
    alignItems: 'center',
    position: 'relative',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    minWidth: 120,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  quantityInput: {
    width: 40,
    height: 36,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  buttonShimmerContainer: {
    marginTop: 20,
    marginHorizontal: 10,
  },
  buttonShimmer: {
    height: 48,
    borderRadius: 8,
    width: '100%',
  },
  leftSide: {
    flex: 1,
    marginRight: 12,
  },
});

export default CCDistDespatchDetailsShimmer;
