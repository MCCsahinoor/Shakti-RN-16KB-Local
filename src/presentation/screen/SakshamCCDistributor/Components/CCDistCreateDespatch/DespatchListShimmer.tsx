import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import DealerSectionHeader from '../SakshamInvoiceHistory/DealerSectionHeader';
import {DealerSectionHeaderShimmer} from '../SakshamInvoiceHistory/InvoiceHistoryShimmer';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const DespatchListItemShimmer = () => {
  return (
    <CustomCards>
      <View style={styles.invoiceRow}>
        <View style={styles.invoiceContent}>
          <View style={styles.invoiceMainRow}>
            <View style={styles.invoiceHeaderLeft}>
              <ShimmerPlaceholder
                style={styles.invoiceIconShimmer}
                shimmerColors={ShimmerColors}
                duration={1200}
              />
              <View style={styles.invoiceIdAndDateRow}>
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
            <View style={styles.invoiceActions}>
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

const DespatchListShimmer = () => {
  return (
    <View style={styles.dealerSection}>
      <DealerSectionHeaderShimmer />
      <DespatchListItemShimmer />
      <DespatchListItemShimmer />
      <DespatchListItemShimmer />
      <DespatchListItemShimmer />
      <DespatchListItemShimmer />
    </View>
  );
};

const styles = StyleSheet.create({
  dealerSection: {
    marginBottom: 20,
  },
  // Dealer Section Header Styles (copied from InvoiceHistoryShimmer)
  cardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 6,
    overflow: 'hidden',
  },
  retailerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 18,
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
  // DespatchListItem shimmer styles
  invoiceRow: {
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 0,
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    minHeight: 52,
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
    width: '100%',
  },
  invoiceHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  invoiceIconShimmer: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    alignSelf: 'center',
  },
  invoiceIdAndDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
    gap: 10,
  },
  invoiceTextShimmer: {
    height: 16,
    borderRadius: 8,
    width: 50,
    alignSelf: 'center',
  },
  invoiceDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'center',
    borderWidth: 1.2,
    borderColor: Colors.primary_shades_bg_5 + '30',
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    minWidth: 100,
  },
  dateIconShimmer: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    marginRight: 6,
    alignSelf: 'center',
  },
  invoiceDateShimmer: {
    height: 14,
    borderRadius: 7,
    width: 70,
    alignSelf: 'center',
  },
  invoiceActions: {
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
    gap: 8,
    alignSelf: 'center',
  },
  nextIconContainerShimmer: {
    width: 33,
    height: 33,
    borderRadius: 16.5,
    marginLeft: 10,
    alignSelf: 'center',
  },
});

export default DespatchListShimmer;
