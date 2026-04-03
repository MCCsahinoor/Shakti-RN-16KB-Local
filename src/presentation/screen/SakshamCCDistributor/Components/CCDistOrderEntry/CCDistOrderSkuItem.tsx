import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { CCDistProductSkuItem } from '../../../../../domain/entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';

interface CartItem extends CCDistProductSkuItem {
  nop: number;
  totalItemVal: number;
}

interface CCDistOrderSkuItemProps {
  item: CartItem;
  index: number;
  onAddItem: (item: CartItem) => void;
  onRemoveItem: (item: CartItem) => void;
  onSkuChange: (item: CartItem, newNop: string) => void;
}

const CCDistOrderSkuItem: React.FC<CCDistOrderSkuItemProps> = ({
  item,
  index,
  onAddItem,
  onRemoveItem,
  onSkuChange,
}) => {
  return (
    <View key={index} style={styles.skuItemContainer}>
      <CustomCards>
        <View style={styles.skuItemContent}>
          <View style={styles.leftSide}>
            <View style={styles.skuHeader}>
              <Text style={styles.skuTitle}>{item.SkuDesc}</Text>
              <View style={styles.skuCodeContainer}>
                <Text style={styles.skuCode}>{item.SkuCode}</Text>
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
                  ₹{formatIndianCurrency(item.SkuDnp)}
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
                  item.nop === 0 && styles.quantityButtonDisabled,
                ]}
                onPress={() => onRemoveItem(item)}
                disabled={item.nop === 0}>
                <FontAwesome5
                  name="minus"
                  size={18}
                  color={
                    item.nop === 0 ? Colors.textColor + '40' : Colors.RedColor
                  }
                />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityInput}
                value={item.nop.toString()}
                onChangeText={text => onSkuChange(item, text)}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textColor + '60'}
              />
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.GreenColor + '90' },
                ]}
                onPress={() => onAddItem(item)}>
                <FontAwesome5 name="plus" size={18} color={Colors.GreenColor} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  skuItemContainer: {
    marginBottom: 12,
  },
  skuItemContent: {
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
  separator: {
    fontSize: 12,
    color: Colors.textColor + '60',
    marginHorizontal: 4,
  },
  stockText: {
    fontSize: 13,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  stockValue: {
    color: Colors.primary_shades_bg_3,
    lineHeight: 18,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  priceText: {
    fontSize: 12,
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

export default CCDistOrderSkuItem;
