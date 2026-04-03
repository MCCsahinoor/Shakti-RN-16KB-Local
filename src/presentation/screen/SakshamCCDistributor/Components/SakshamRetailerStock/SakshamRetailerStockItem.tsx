import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import { StockDetailsItem } from '../../../../../domain/entities/SakshamCCDistributor/StockDetails.entities';

export const getStockStatusBgColor = (status: string) => {
  switch (status) {
    case 'High':
      return Colors.GreenColor + '20';
    case 'Adequate':
      return Colors.primary_shades_bg_5 + '20';
    case 'Low':
      return Colors.color_amber + '20';
    case 'No Stock':
      return Colors.RedColor + '20';
    default:
      return '#e0e0e0';
  }
};

export const getStockStatusBorder = (status: string) => {
  switch (status) {
    case 'High':
      return { borderColor: Colors.GreenColor };
    case 'Adequate':
      return { borderColor: Colors.primary_shades_bg_5 };
    case 'Low':
      return { borderColor: Colors.color_amber };
    case 'No Stock':
      return { borderColor: Colors.RedColor };
    default:
      return { borderColor: '#757575' };
  }
};

export const getStockStatusTextColor = (status: string) => {
  switch (status) {
    case 'High':
      return Colors.GreenColor;
    case 'Adequate':
      return Colors.primary_shades_bg_5;
    case 'Low':
      return Colors.color_amber;
    case 'No Stock':
      return Colors.RedColor;
    default:
      return '#222';
  }
};

export const SakshamRetailerStockItem = ({ item }: { item: StockDetailsItem }) => (
  <View style={styles.cardWrapper}>
    <CustomCards>
      <View style={styles.stockCardContent}>
        <View style={styles.stockLeft}>
          <View style={styles.productIconBg}>
            <MaterialCommunityIcons
              name="cube-outline"
              size={22}
              color={Colors.primary_shades_bg_5}
            />
          </View>
          <Text style={styles.bmName}>{item.BmName}</Text>
        </View>
        <View
          style={[
            styles.stockStatusPremium,
            getStockStatusBorder(item.SedStockDesc),
            { backgroundColor: getStockStatusBgColor(item.SedStockDesc) },
          ]}>
          <Text
            style={[
              styles.stockStatusTextPremium,
              { color: getStockStatusTextColor(item.SedStockDesc) },
            ]}>
            {item.SedStockDesc}
          </Text>
        </View>
      </View>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 10,
    marginTop: 8,
    marginBottom: 4,
  },
  stockCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: 'transparent',
  },
  stockLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  productIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_tints_bg_8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  bmName: {
    color: Colors.textColor,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    letterSpacing: 0.2,
    lineHeight: 16,
    flex: 1,
  },
  stockStatusPremium: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 2,
    borderRadius: 16,
    marginLeft: 12,
    minWidth: 80,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: 28,
    borderWidth: 1.2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    marginTop: 2,
    backgroundColor: 'transparent',
  },
  stockStatusTextPremium: {
    fontWeight: '600',
    fontSize: 11,
    alignSelf: 'center',
    letterSpacing: 0.2,
    textShadowColor: 'rgba(0,0,0,0.08)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    lineHeight: 16,
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 12,
  },
});
