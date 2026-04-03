import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface OrderApprovalSkuCardProps {
  item: any;
  index: number;
  addItem: (item: any) => void;
  removeItem: (item: any) => void;
  skuChange: (item: any, newNop: string) => void;
}

const OrderApprovalSkuCard: React.FC<OrderApprovalSkuCardProps> = ({
  item,
  index,
  addItem,
  removeItem,
  skuChange,
}) => {
  console.log('OrderApprovalSkuCard item:', item);
  return (
    <View key={index} style={styles.skuItemContainer}>
      <CustomCards>
        <View style={styles.skuItemContent}>
          <View style={styles.leftSide}>
            <View style={styles.skuHeader}>
              <Text style={styles.skuTitle}>
                {item.sku_desc || item.SkuDesc || 'N/A'}
              </Text>
              <View style={styles.skuCodeContainer}>
                <Text style={styles.skuCode}>
                  {item.od_sku_code || item.OdSkuCode || 'N/A'}
                </Text>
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
                  ₹{formatIndianCurrency(item.od_sku_dnp || item.OdSkuDnp || 0)}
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
                  (item.od_nop_rtlr || item.OdNopRtlr || 0) === 0 &&
                  styles.quantityButtonDisabled,
                ]}
                onPress={() => removeItem(item)}
                disabled={(item.od_nop_rtlr || item.OdNopRtlr || 0) === 0}>
                <FontAwesome5
                  name="minus"
                  size={18}
                  color={
                    (item.od_nop_rtlr || item.OdNopRtlr || 0) === 0
                      ? Colors.textColor + '40'
                      : Colors.RedColor
                  }
                />
              </TouchableOpacity>
              <TextInput
                style={styles.quantityInput}
                value={(item.od_nop_rtlr || item.OdNopRtlr || 0).toString()}
                onChangeText={text => skuChange(item, text)}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={Colors.textColor + '60'}
              />
              <TouchableOpacity
                style={[
                  styles.quantityButton,
                  { borderColor: Colors.GreenColor + '90' },
                ]}
                onPress={() => addItem(item)}>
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
    justifyContent: 'center',
    fontSize: 16,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
    backgroundColor: 'transparent',
    borderWidth: 0,
    marginHorizontal: 2,
    padding: 0,
  },
});

export default OrderApprovalSkuCard;
