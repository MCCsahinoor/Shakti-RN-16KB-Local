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

interface CartListItemProps {
  cartObj: any;
  addItem: (cartObj: any) => void;
  removeItem: (cartObj: any) => void;
  onNopChange: (cartObj: any, value: string) => void;
}

const CartListItem: React.FC<CartListItemProps> = ({
  cartObj,
  addItem,
  removeItem,
  onNopChange,
}) => {
  return (
    <View style={styles.cartItemContainer}>
      <CustomCards>
        <View style={styles.cartItemContent}>
          <View style={styles.leftSide}>
            <View style={styles.skuHeader}>
              <Text style={styles.skuTitle}>{cartObj.item.SkuDesc}</Text>
              <View style={styles.skuCodeContainer}>
                <Text style={styles.skuCode}>{cartObj.item.SkuCode}</Text>
              </View>
            </View>
            <View style={styles.skuDetails}>
              <View style={styles.detailRow}>
                <Ionicons
                  name="pricetag-outline"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                />
                <Text style={styles.priceText}>
                  ₹{formatIndianCurrency(cartObj.item.SkuDnp)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.rightSide}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.RedColor + '90' },
                  cartObj.nop === 0 && styles.quantityButtonDisabled,
                ]}
                onPress={() => removeItem(cartObj)}
                disabled={cartObj.nop === 0}>
                <Ionicons
                  name="remove"
                  size={16}
                  color={
                    cartObj.nop === 0
                      ? Colors.textColor + '40'
                      : Colors.RedColor
                  }
                />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityInput}
                value={cartObj.nop.toString()}
                onChangeText={text => onNopChange(cartObj, text)}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textColor + '60'}
              />
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.GreenColor + '90' },
                ]}
                onPress={() => addItem(cartObj)}>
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
    marginBottom: 12,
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
  skuHeader: {
    marginBottom: 6,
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
  },
  skuCode: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  skuDetails: {
    gap: 4,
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
    borderColor: Colors.primary_shades_bg_5 + '50',
    backgroundColor: Colors.primary_tints_bg_10 + '50',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    minWidth: 130,
    justifyContent: 'center',
  },
  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.full_white,
    marginHorizontal: 4,
    elevation: 0,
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
});

export default CartListItem;
