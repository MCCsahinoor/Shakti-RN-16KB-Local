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

// Dealer Section Header Shimmer
export const DealerSectionHeaderShimmer = () => {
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
            duration={1500}
          />
          <ShimmerPlaceholder
            style={styles.retailerTextShimmer}
            shimmerColors={ShimmerHeaderColors}
            duration={1500}
          />
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

// Invoice Item Shimmer
const InvoiceItemShimmer = () => {
  return (
    <CustomCards>
      <View style={styles.invoiceRow}>
        <View style={styles.invoiceContent}>
          <View style={styles.invoiceMainRow}>
            <View style={styles.invoiceHeaderLeft}>
              <View style={styles.iconAndIdRow}>
                <ShimmerPlaceholder
                  style={styles.invoiceIconShimmer}
                  shimmerColors={ShimmerColors}
                />
                <View style={styles.invoiceIdContainer}>
                  <ShimmerPlaceholder
                    style={styles.invoiceTextShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <View style={styles.invoiceDateContainer}>
                    <ShimmerPlaceholder
                      style={styles.dateIconShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.invoiceDateShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              </View>
            </View>
            <View style={styles.invoiceActions}>
              <ShimmerPlaceholder
                style={styles.inlineLogoShimmer}
                shimmerColors={ShimmerColors}
                duration={1000}
              />
              <ShimmerPlaceholder
                style={styles.actionIconContainerShimmer}
                shimmerColors={ShimmerColors}
                duration={1200}
              />
              <ShimmerPlaceholder
                style={styles.nextIconContainerShimmer}
                shimmerColors={ShimmerColors}
                duration={1200}
              />
            </View>
          </View>
        </View>
      </View>
    </CustomCards>
  );
};

// Main Invoice History Shimmer Component
const InvoiceHistoryShimmer = () => {
  return (
    <View style={styles.dealerSection}>
      <DealerSectionHeaderShimmer />
      <InvoiceItemShimmer />
      <InvoiceItemShimmer />
      <InvoiceItemShimmer />
      <InvoiceItemShimmer />
      <InvoiceItemShimmer />
    </View>
  );
};

const styles = StyleSheet.create({
  dealerSection: {
    marginBottom: 20,
  },
  // Dealer Section Header Styles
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
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  retailerIconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 12,
  },
  retailerTextShimmer: {
    height: 16,
    borderRadius: 8,
    flex: 1,
  },
  // Invoice Item Styles
  invoiceRow: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 0,
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  invoiceContent: {
    flex: 1,
    zIndex: 1,
  },
  invoiceMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  invoiceHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  iconAndIdRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 12,
  },
  invoiceIdContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
  },
  invoiceIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 8,
    marginTop: 2,
  },
  invoiceTextShimmer: {
    height: 16,
    borderRadius: 8,
    marginBottom: 4,
    width: '75%',
  },
  invoiceDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '30',
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  dateIconShimmer: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    marginRight: 6,
  },
  invoiceDateShimmer: {
    height: 12,
    borderRadius: 6,
    width: 60,
  },
  invoiceActions: {
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
  },
  inlineLogoShimmer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 8,
  },
  actionIconContainerShimmer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 4,
  },
  nextIconContainerShimmer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginLeft: 12,
  },
});

export default InvoiceHistoryShimmer;
