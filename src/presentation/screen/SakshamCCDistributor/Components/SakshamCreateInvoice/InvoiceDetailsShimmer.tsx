import React from 'react';
import {View, StyleSheet} from 'react-native';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const CartItemShimmer: React.FC = () => (
  <View style={styles.cartItemContainer}>
    <CustomCards>
      <View style={styles.cartItemContent}>
        <View style={styles.leftSide}>
          <ShimmerPlaceholder style={styles.skuTitleShimmer} />
          <ShimmerPlaceholder style={styles.skuCodeShimmer} />
          <View style={styles.detailRow}>
            <ShimmerPlaceholder style={styles.priceIconShimmer} />
            <ShimmerPlaceholder style={styles.priceTextShimmer} />
          </View>
        </View>
        <View style={styles.rightSide}>
          <View style={styles.quantityContainer}>
            <ShimmerPlaceholder style={styles.quantityBtnShimmer} />
            <ShimmerPlaceholder style={styles.quantityInputShimmer} />
            <ShimmerPlaceholder style={styles.quantityBtnShimmer} />
          </View>
        </View>
      </View>
    </CustomCards>
  </View>
);

const InvoiceDetailsShimmer: React.FC = () => (
  <View style={styles.mainContainer}>
    <View style={styles.contentContainer}>
      {[...Array(4)].map((_, i) => (
        <CartItemShimmer key={i} />
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingTop: 8,
  },
  cartItemContainer: {
    marginBottom: 10,
    marginHorizontal: 10,
  },
  cartItemContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSide: {
    flex: 1,
    marginRight: 12,
  },
  skuTitleShimmer: {
    height: 18,
    borderRadius: 6,
    width: '60%',
    marginBottom: 6,
  },
  skuCodeShimmer: {
    height: 12,
    borderRadius: 4,
    width: 80,
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 6,
  },
  priceTextShimmer: {
    height: 14,
    borderRadius: 6,
    width: 60,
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
  quantityBtnShimmer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  quantityInputShimmer: {
    width: 40,
    height: 36,
    borderRadius: 8,
    marginHorizontal: 2,
  },
  footerContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'column',
    gap: 8,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  footerIconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 6,
  },
  footerLabelShimmer: {
    height: 16,
    borderRadius: 8,
    width: 120,
  },
  footerValueShimmer: {
    height: 20,
    borderRadius: 10,
    width: 80,
  },
  footerButtonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  footerButtonShimmer: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    marginHorizontal: 2,
  },
});

export default InvoiceDetailsShimmer;
