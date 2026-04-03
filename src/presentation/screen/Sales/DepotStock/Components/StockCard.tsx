import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {DepotSkuDataProps} from '../../../../../domain/entities/Depot Stock/DepotSKUData';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';

type StockStatus = 'available' | 'limited' | 'no_stock';

interface StockCardProps {
  item: DepotSkuDataProps;
  status: StockStatus;
}

const statusColors: any = {
  Available: Colors.GreenColor,
  Limited: Colors.color_purple,
  no_stock: Colors.RedColor,
};

const statusLabelMap: any = {
  Available: 'Available',
  Limited: 'Limited',
  no_stock: 'No Stock',
};

export const StockCard = ({item, status}: StockCardProps) => {
  const statusKey = item.STK === 'No Stock' ? 'no_stock' : item.STK;
  const statusColor = statusColors[statusKey] || Colors.color_purple;
  const statusLabel = statusLabelMap[statusKey] || 'Status';

  return (
    <View style={styles.card}>
      <CustomCards>
        <View style={styles.container}>
          <View style={styles.topRow}>
            <Text style={styles.depot}>{item.depot}</Text>
            <View style={[styles.statusPill, {backgroundColor: statusColor}]}>
              <Text style={styles.statusText}>{statusLabel}</Text>
            </View>
          </View>

          <Text style={styles.product} numberOfLines={1} ellipsizeMode="tail">
            {item.descr}
          </Text>

          <View style={styles.divider} />

          <View style={styles.bottomRow}>
            <View style={styles.metaPill}>
              <Text style={styles.metaLabel}>Pack</Text>
              <Text style={styles.metaValue}>{item.pack_size}</Text>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 6,
    marginHorizontal: 10,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
    shadowColor: '#000',
    shadowOpacity: 0.06,
    elevation: 2,
  },
  container: {
    padding: 10,
    borderRadius: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  depot: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    flexShrink: 1,
    marginRight: 8,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  statusText: {
    color: Colors.full_white,
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  product: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_dark_gray,
    marginTop: 0,
    marginBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.primary_shades_bg_3 + '50',
    marginBottom: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: Colors.primary_shades_bg_3 + '20',
    borderRadius: 8,
  },
  metaLabel: {
    fontSize: 11,
    color: Colors.color_dark_gray,
    marginRight: 6,
    textTransform: 'uppercase',
    fontFamily: Fonts.PoppinsMedium,
  },
  metaValue: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsSemiBold,
  },
});

export default StockCard;
