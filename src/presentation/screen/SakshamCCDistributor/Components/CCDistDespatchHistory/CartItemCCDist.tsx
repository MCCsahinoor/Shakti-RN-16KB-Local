import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {CCDistDespatchCartListItem} from '../../../../../domain/entities/SakshamCCDistributor/CCDistDespatchCartList.entities';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import {Colors, Fonts} from '../../../../theme/theme';

interface CartItemWithTotal {
  item: CCDistDespatchCartListItem;
  nop: number;
  totalItemVal: number;
}

interface CartItemProps {
  cartItem: CartItemWithTotal;
}

const CartItemCCDist: React.FC<CartItemProps> = ({cartItem}) => {
  return (
    <View style={styles.cartItemWrapper}>
      <CustomCards>
        <View style={styles.cartItemContainer}>
          {/* Left Section - Product Info */}
          <View style={styles.leftSection}>
            <View style={styles.productHeader}>
              <FontAwesome5
                name="cube"
                size={16}
                color={Colors.primary_shades_bg_5}
                style={styles.productIcon}
              />
              <Text style={styles.skuDescription} numberOfLines={2}>
                {cartItem.item.SkuDesc}
              </Text>
            </View>
            <View style={styles.productDetails}>
              <View style={styles.skuInfoRow}>
                <Text style={styles.skuCodeLabel}>SKU:</Text>
                <Text style={styles.skuCode}>{cartItem.item.SkuCode}</Text>
              </View>
              <View style={styles.priceRow}>
                <View style={styles.priceInfo}>
                  <Text style={styles.priceLabel}>Price:</Text>
                  <Text style={styles.priceValue}>
                    ₹{formatIndianCurrency(cartItem.item.SkuDnp)}
                  </Text>
                </View>
                <View style={styles.gstInfo}>
                  <Text style={styles.gstLabel}>GST:</Text>
                  <Text style={styles.gstValue}>
                    {cartItem.item.SkuGstRate}%
                  </Text>
                </View>
              </View>
            </View>
          </View>
          {/* Right Section - Quantity and Total */}
          <View style={styles.rightSection}>
            <View style={styles.quantityContainer}>
              <Text style={styles.quantityLabel}>NOP</Text>
              <View style={styles.quantityBox}>
                <Text style={styles.quantityValue}>{cartItem.nop}</Text>
              </View>
            </View>
            <View style={styles.totalContainer}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>
                ₹{formatIndianCurrency(cartItem.totalItemVal)}
              </Text>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cartItemWrapper: {
    marginBottom: 12,
  },
  cartItemContainer: {
    padding: 10,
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
  productIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  skuDescription: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 18,
  },
  productDetails: {
    marginLeft: 24, // Align with text after icon
  },
  skuInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  skuCodeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  skuCode: {
    fontSize: 10,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '500',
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
  priceLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  priceValue: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  gstInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gstLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 4,
  },
  gstValue: {
    fontSize: 10,
    fontWeight: '500',
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsMedium,
  },
  rightSection: {
    alignItems: 'flex-end',
    minWidth: 80,
  },
  quantityContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  quantityLabel: {
    fontSize: 9,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  quantityBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    minWidth: 50,
    alignItems: 'center',
  },
  quantityValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
  totalContainer: {
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 9,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  totalValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
});

export default CartItemCCDist;
