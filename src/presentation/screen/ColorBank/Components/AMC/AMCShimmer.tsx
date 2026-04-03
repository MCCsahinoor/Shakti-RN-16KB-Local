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

const AMCShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.periodContainer}>
              <ShimmerPlaceholder
                style={styles.bookingIdShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
            <View style={styles.refundContainer}>
              <ShimmerPlaceholder
                style={styles.amountShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.amountLabelShimmer}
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
            <View style={[styles.detailItem, styles.fullWidth]}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View style={styles.addressContainer}>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.addressValueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>

          <View style={styles.invoiceSection}>
            <View style={styles.typeContainer}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.invoiceLabelShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.invoiceValueShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>

          <View style={styles.confirmationSection}>
            {[1].map((_, index) => (
              <View key={index} style={styles.confirmationItem}>
                <ShimmerPlaceholder
                  style={styles.detailIconShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.confirmationLabelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.confirmationValueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            ))}
          </View>

          <View style={styles.payableAmountSection}>
            <View style={styles.payableAmountContainer}>
              <ShimmerPlaceholder
                style={styles.payableAmountLabelShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.payableAmountValueShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>

          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <ShimmerPlaceholder
                style={styles.buttonShimmer}
                shimmerColors={ShimmerColors}
              />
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
  periodContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  refundContainer: {
    flex: 3,
    alignItems: 'center',
  },
  statusContainer: {
    flex: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingIdShimmer: {
    width: 120,
    height: 20,
    borderRadius: 4,
  },
  amountShimmer: {
    width: 80,
    height: 20,
    borderRadius: 4,
  },
  amountLabelShimmer: {
    width: 60,
    height: 12,
    borderRadius: 4,
    marginTop: 4,
  },
  badgeShimmer: {
    width: 100,
    height: 24,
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
    marginRight: 6,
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
  addressContainer: {
    flex: 1,
  },
  addressValueShimmer: {
    width: '90%',
    height: 16,
    borderRadius: 4,
  },
  invoiceSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    marginHorizontal: 2,
  },
  invoiceLabelShimmer: {
    width: 100,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  invoiceValueShimmer: {
    width: 150,
    height: 16,
    borderRadius: 4,
  },
  confirmationSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  confirmationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    paddingHorizontal: 4,
  },
  confirmationLabelShimmer: {
    width: 120,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  confirmationValueShimmer: {
    width: 150,
    height: 16,
    borderRadius: 4,
  },
  payableAmountSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  payableAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.color_dark_gray + '10',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.color_dark_gray + '20',
  },
  payableAmountLabelShimmer: {
    width: 100,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  payableAmountValueShimmer: {
    width: 120,
    height: 20,
    borderRadius: 4,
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
  buttonShimmer: {
    flex: 1,
    height: 36,
    borderRadius: 6,
  },
});

export default AMCShimmer;
