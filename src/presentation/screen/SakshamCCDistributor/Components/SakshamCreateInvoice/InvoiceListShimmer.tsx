import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import { Colors, ShimmerHeaderColors } from '../../../../theme/theme';
import { ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const InvoiceListSectionHeaderShimmer = () => (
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

const InvoiceListItemShimmer = () => (
  <CustomCards>
    <View style={styles.invoiceRow}>
      <View style={styles.invoiceContent}>
        <View style={styles.invoiceMainRow}>
          <View style={styles.invoiceHeaderLeft}>
            <View style={styles.iconAndIdRow}>
              <ShimmerPlaceholder
                style={styles.invoiceIconShimmer}
                shimmerColors={ShimmerColors}
                duration={1200}
              />
              <View style={styles.invoiceIdRow}>
                <ShimmerPlaceholder
                  style={styles.invoiceTextShimmer}
                  shimmerColors={ShimmerColors}
                  duration={1200}
                />
                <View style={styles.invoiceDateContainer}>
                  <ShimmerPlaceholder
                    style={styles.dateIconShimmer}
                    shimmerColors={ShimmerColors}
                    duration={1200}
                  />
                  <ShimmerPlaceholder
                    style={styles.invoiceDateShimmer}
                    shimmerColors={ShimmerColors}
                    duration={1200}
                  />
                </View>
              </View>
            </View>
          </View>
          <View style={styles.invoiceActions}>
            <ShimmerPlaceholder
              style={styles.actionIconContainerShimmer}
              shimmerColors={ShimmerColors}
              duration={1200}
            />
          </View>
        </View>
      </View>
    </View>
  </CustomCards>
);

const InvoiceListShimmer = () => (
  <View style={styles.dealerSection}>
    <InvoiceListSectionHeaderShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
    <InvoiceListItemShimmer />
  </View>
);

const styles = StyleSheet.create({
  dealerSection: {
    marginBottom: 20,
  },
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
    minHeight: 65,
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
    paddingVertical: 18,
    paddingHorizontal: 18,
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
  invoiceRow: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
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
  invoiceIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'nowrap',
    minHeight: 20,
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
    width: 70,
    marginBottom: 0,
  },
  invoiceDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'center',
    borderWidth: 1.2,
    borderColor: Colors.primary_shades_bg_5 + '30',
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    marginLeft: 0,
    minHeight: 20,
  },
  dateIconShimmer: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
    marginRight: 4,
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
  actionIconContainerShimmer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 4,
  },
});

export default InvoiceListShimmer;
