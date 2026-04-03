import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface SakshamInvoiceCartItemProps {
  item: any;
  addItem: (item: any) => void;
  removeItem: (item: any) => void;
  updateQuantity: (item: any, value: string) => void;
}

const SakshamInvoiceCartItem: React.FC<SakshamInvoiceCartItemProps> = ({
  item,
  addItem,
  removeItem,
  updateQuantity,
}) => {
  return (
    <View style={styles.cartItemContainer}>
      <CustomCards>
        <View style={styles.cartItemContent}>
          <View style={styles.leftSide}>
            <Text style={styles.skuTitle}>{item.SkuDescription}</Text>
            <View style={styles.skuCodeContainer}>
              <Text style={styles.skuCode}>{item.SkuCode}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons
                name="pricetag-outline"
                size={14}
                color={Colors.primary_shades_bg_3}
              />
              <Text style={styles.priceText}>
                ₹{formatIndianCurrency(item.SkuDnp)}
              </Text>
            </View>
          </View>
          <View style={styles.rightSide}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.RedColor + '40' },
                  item.nop === 0 && styles.quantityButtonDisabled,
                ]}
                onPress={() => removeItem(item)}
                disabled={item.nop === 0}>
                <Ionicons
                  name="remove"
                  size={16}
                  color={
                    item.nop === 0 ? Colors.textColor + '40' : Colors.RedColor
                  }
                />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityInput}
                value={String(item.nop)}
                onChangeText={val => updateQuantity(item, val)}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textColor + '60'}
              />
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.GreenColor + '40' },
                ]}
                onPress={() => addItem(item)}>
                <Ionicons name="add" size={16} color={Colors.GreenColor} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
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
  skuTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 4,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  skuCodeContainer: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  skuCode: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 16,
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
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.full_white,
    marginHorizontal: 4,
    borderWidth: 1.5,
  },
  quantityButtonDisabled: {
    backgroundColor: Colors.textColor + '10',
  },
  quantityInput: {
    width: 40,
    height: 36,
    textAlign: 'center',
    fontSize: 14,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    backgroundColor: 'transparent',
    borderWidth: 0,
    marginHorizontal: 2,
    padding: 0,
  },
  totalContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 2,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
  },
});

export default SakshamInvoiceCartItem;
