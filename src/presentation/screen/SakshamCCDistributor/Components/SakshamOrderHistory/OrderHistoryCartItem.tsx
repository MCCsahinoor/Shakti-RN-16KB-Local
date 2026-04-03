import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {Colors, Fonts} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';

interface CartItemWithTotal {
  item: any;
  nop: number;
  totalItemVal: number;
}

interface OrderHistoryCartItemProps {
  item: CartItemWithTotal;
}

const OrderHistoryCartItem: React.FC<OrderHistoryCartItemProps> = ({
  item: cartItem,
}) => {
  return (
    <View style={styles.cartItemWrapper}>
      <CustomCards>
        <View style={styles.cartItemContainer}>
          {/* Left Section - Product Info */}
          <View style={styles.leftSection}>
            <View style={styles.productHeader}>
              <FontAwesome5
                name="cube"
                size={14}
                color={Colors.primary_shades_bg_5}
                style={styles.productIcon}
              />
              <Text style={styles.skuDescription} numberOfLines={2}>
                {cartItem.item.sku_desc || cartItem.item.SkuDesc || 'N/A'}
              </Text>
            </View>
            <View style={styles.productDetails}>
              <View style={styles.skuInfoRow}>
                <Text style={styles.skuCodeLabel}>SKU:</Text>
                <Text style={styles.skuCode}>
                  {cartItem.item.od_sku_code ||
                    cartItem.item.OdSkuCode ||
                    'N/A'}
                </Text>
              </View>
              <View style={styles.priceRow}>
                <View style={styles.priceInfo}>
                  <Text style={styles.priceLabel}>Price:</Text>
                  <Text style={styles.priceValue}>
                    ₹
                    {formatIndianCurrency(
                      cartItem.item.od_sku_dnp || cartItem.item.OdSkuDnp || 0,
                    )}
                  </Text>
                </View>
                <View style={styles.gstInfo}>
                  <Text style={styles.gstLabel}>GST:</Text>
                  <Text style={styles.gstValue}>
                    {cartItem.item.od_sku_gst_rate ||
                      cartItem.item.OdSkuGstRate ||
                      0}
                    %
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
    marginBottom: 8,
  },
  cartItemContainer: {
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftSection: {
    flex: 1,
    marginRight: 12,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  productIcon: {
    marginRight: 6,
    marginTop: 1,
  },
  skuDescription: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 16,
  },
  productDetails: {
    marginLeft: 20,
  },
  skuInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  skuCodeLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 3,
  },
  skuCode: {
    fontSize: 11,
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
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 3,
  },
  priceValue: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  gstInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gstLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginRight: 3,
  },
  gstValue: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.primary_shades_bg,
    fontFamily: Fonts.PoppinsMedium,
  },
  rightSection: {
    alignItems: 'flex-end',
    minWidth: 70,
  },
  quantityContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  quantityLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 3,
  },
  quantityBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '30',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 40,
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
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 3,
  },
  totalValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
});

export default OrderHistoryCartItem;
