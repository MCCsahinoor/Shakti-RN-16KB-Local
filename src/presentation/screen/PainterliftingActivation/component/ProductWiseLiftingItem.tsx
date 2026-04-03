import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../components/CustomCards';
import { sclProductListEntity } from '../../../../domain/entities/PainterliftingActivation/slcProductList.entities';
import { Colors, Fonts } from '../../../theme/theme';

interface ProductWiseLiftingItemProps {
  item: sclProductListEntity;
  selectedValue?: 'A' | 'R' | null;
  onSelectionChange: (trxId: string, value: 'A' | 'R') => void;
}

const ProductWiseLiftingItem: React.FC<ProductWiseLiftingItemProps> = ({ item, selectedValue, onSelectionChange }) => {
  const [localValue, setLocalValue] = useState<'A' | 'R' | null>(selectedValue ?? null);
  const value = selectedValue ?? localValue;

  useEffect(() => {
    setLocalValue(selectedValue ?? null);
  }, [selectedValue]);

  const handleSelect = (v: 'A' | 'R') => {
    if (selectedValue === undefined) setLocalValue(v);
    onSelectionChange?.(item.TrxId, v);
  };


  return (
    <View style={styles.productItem}>
      <CustomCards>
        <View style={styles.productCardContent}>
          {item.TokenCode && (
            <View style={styles.tokenBadgeContainer}>
              <View style={styles.tokenBadge}>
                <Ionicons name="pricetags-outline" size={14} color={Colors.primary_shades_bg} />
                <Text style={styles.tokenBadgeText}>{item.TokenCode}</Text>
              </View>
              {/* <Text style={styles.productName} numberOfLines={2} ellipsizeMode="tail" >{item.ProductName}</Text> */}
              {(item.ApprovalStatus === 'Pending' || item.ApprovalStatus === 'P') ? (
                <View style={styles.trxDateRow}>
                  <Ionicons name="calendar-outline" size={14} color={Colors.primary_shades_bg_5} />
                  <Text style={styles.trxDate}>{item.TrxDate}</Text>
                </View>
              ) : (
                <Text style={[styles.statusBadge, item.ApprovalStatus === 'Approved' ? styles.approved : item.ApprovalStatus === 'Rejected' ? styles.rejected : styles.pending]}>
                  {item.ApprovalStatus}
                </Text>
              )}

            </View>
          )}
          <View style={styles.productMeta}>
            <Text style={styles.productVol}><Text style={styles.productCodeText}>Vol:</Text> {item.ProductVol}L</Text>
            {(item.ApprovalStatus === 'Pending' || item.ApprovalStatus === 'P') ? (
              <View style={styles.radioContainer}>
                <TouchableOpacity
                  style={styles.radioRow}
                  onPress={() => handleSelect('A')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.radioOuter, value === 'A' && styles.radioOuterSelected]}>
                    {value === 'A' && <View style={styles.radioInner} />}
                  </View>
                  <Text style={styles.radioLabel}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.radioRow}
                  onPress={() => handleSelect('R')}
                  activeOpacity={0.7}
                >
                  <View style={[styles.radioOuter, value === 'R' && styles.radioOuterSelected]}>
                    {value === 'R' && <View style={styles.radioInner} />}
                  </View>
                  <Text style={styles.radioLabel}>Reject</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.trxDateRow}>
                <Ionicons name="calendar-outline" size={14} color={Colors.primary_shades_bg_5} />
                <Text style={styles.trxDate}>{item.TrxDate}</Text>
              </View>
            )}
          </View>


        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  productItem: {
    marginBottom: 8,
    paddingHorizontal: 10,
  },
  productCardContent: {
    padding: 8,
  },
  trxDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  trxDate: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    lineHeight: 18,
  },
  tokenBadgeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    alignContent: 'center',
    width: '100%',
    marginBottom: 8,
  },
  tokenBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_6,
  },
  tokenBadgeText: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg,
    lineHeight: 18,
  },
  productName: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_6,
    width: '70%',
    lineHeight: 18,
  },
  productMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    justifyContent: 'space-between',
    alignContent: 'center'
  },
  productCode: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
  },
  productCodeText: {
    fontFamily: Fonts.PoppinsSemiBold,
  },
  productVol: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_dark_gray,
    lineHeight: 18,
  },
  statusBadge: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsSemiBold,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  approved: {
    backgroundColor: '#E8F5E9',
    color: '#2E7D32',
  },
  rejected: {
    backgroundColor: '#FFEBEE',
    color: '#C62828',
  },
  pending: {
    backgroundColor: '#FFF3E0',
    color: '#E65100',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    justifyContent: 'flex-end',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    height: 15,
    width: 15,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  radioOuterSelected: {
    borderColor: Colors.primary_shades_bg,
  },
  radioInner: {
    height: 9,
    width: 9,
    borderRadius: 5,
    backgroundColor: Colors.primary_shades_bg,
  },
  radioLabel: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.primary_shades_bg_6,
    lineHeight: 18,
  },
});

export default ProductWiseLiftingItem;
