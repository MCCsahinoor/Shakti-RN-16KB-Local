import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import { Colors } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface SakshamOrderListCardProps {
  item: {
    oh_id: string;
    oh_display_id: string;
    oh_status: string;
    oh_status_desc: string;
    tot_item: number;
    ord_val: number;
    listRetailerOrderListModel?: any | null;
    listRetailerOrderListDtlsModel?: any | null;
  };
  onPress: (oh_id: string) => void;
}

const SakshamOrderListCard: React.FC<SakshamOrderListCardProps> = ({
  item,
  onPress,
}) => {
  return (
    <View style={styles.cardContainer}>
      <CustomCards>
        <LinearGradient
          style={styles.cardHeader}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContent}>
            <View style={styles.orderInfo}>
              <Icon
                name="shopping-cart"
                size={16}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.orderId}>{item.oh_display_id}</Text>
            </View>
            <View style={styles.headerRight}>
              <View style={[styles.statusBadge]}>
                <Text style={styles.statusText}>{item.oh_status_desc}</Text>
              </View>
              <TouchableOpacity
                style={styles.nextPageButton}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                onPress={() => onPress(item.oh_id)}>
                <View style={styles.nextIconBackground}>
                  <Ionicons
                    name="arrow-redo-outline"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.cardBody}>
          <View style={styles.premiumStatsRow}>
            <View style={styles.premiumStatItem}>
              <View style={styles.premiumIconWrapper}>
                <LinearGradient
                  colors={[
                    Colors.primary_shades_bg_3,
                    Colors.primary_shades_bg_5,
                  ]}
                  style={styles.premiumIconGradient}>
                  <Icon name="cube" size={16} color={Colors.full_white} />
                </LinearGradient>
              </View>
              <View style={styles.premiumStatContent}>
                <Text style={styles.premiumStatLabel}>ITEMS:</Text>
                <Text style={styles.premiumStatValue}>{item.tot_item}</Text>
              </View>
            </View>
            <View style={styles.premiumDivider} />
            <View style={styles.premiumStatItem}>
              <View style={styles.premiumIconWrapper}>
                <LinearGradient
                  colors={[
                    Colors.color_medium_green,
                    Colors.primary_shades_bg_5,
                  ]}
                  style={styles.premiumIconGradient}>
                  <Icon name="rupee-sign" size={16} color={Colors.full_white} />
                </LinearGradient>
              </View>
              <View style={styles.premiumStatContent}>
                <Text style={styles.premiumStatLabel}>AMOUNT:</Text>
                <Text style={styles.premiumStatValue}>
                  {formatIndianCurrency(item.ord_val)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginHorizontal: 10,
    marginVertical: 6,
  },
  cardHeader: {
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 6,
  },
  orderId: {
    color: Colors.full_white,
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '10',
    borderWidth: 1,
    borderColor: Colors.full_white + '15',
  },
  statusText: {
    color: Colors.full_white,
    fontSize: 9,
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
    lineHeight: 18,
  },
  cardBody: {
    padding: 16,
  },
  premiumStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary_shades_bg_5 + '08',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '12',
  },
  premiumStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  premiumIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    zIndex: 1,
  },
  premiumIconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumStatContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  premiumStatValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textColor,
    fontFamily: 'Poppins-Bold',
    lineHeight: 18,
  },
  premiumStatLabel: {
    fontSize: 10,
    color: Colors.color_dark_gray,
    fontFamily: 'Poppins-Medium',
    textTransform: 'uppercase',
    lineHeight: 16,
  },
  premiumDivider: {
    width: 1,
    height: '75%',
    backgroundColor: Colors.primary_shades_bg_5 + '20',
  },
  nextPageButton: {
    marginLeft: 8,
  },
  nextIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SakshamOrderListCard;
