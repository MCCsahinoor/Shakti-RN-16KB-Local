import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import Icon from 'react-native-vector-icons/FontAwesome5';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { CCDistOrderApprovalPendingRetailerDetails } from '../../../../../domain/entities/SakshamCCDistributor/CCDistOrderApprovalPendingRetailerResponse.entities';

const RetailerApprovalCard = ({
  item,
  onPress,
}: {
  item: CCDistOrderApprovalPendingRetailerDetails;
  onPress: (item: CCDistOrderApprovalPendingRetailerDetails) => void;
}) => (
  <View style={styles.cardContainer}>
    <CustomCards>
      <LinearGradient
        style={styles.cardHeader}
        colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}>
        <View style={styles.headerContent}>
          <View style={styles.orderInfo}>
            <FontAwesome6
              name="store"
              size={16}
              color={Colors.full_white}
              style={styles.headerIcon}
            />
            <Text style={styles.orderId}>{item.DealerName}</Text>
          </View>
          <TouchableOpacity
            style={styles.nextPageButton}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            onPress={() => onPress(item)}>
            <View style={styles.nextIconBackground}>
              <Ionicons
                name="arrow-redo-outline"
                size={20}
                color={Colors.full_white}
              />
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <View style={styles.cardBody}>
        <View style={styles.premiumStatsRow}>
          <View style={styles.premiumStatItem}>
            <View style={styles.premiumIconWrapper}>
              <LinearGradient
                colors={[
                  Colors.primary_shades_bg_5,
                  Colors.primary_shades_bg_3,
                ]}
                style={styles.premiumIconGradient}>
                <Icon
                  name="shopping-cart"
                  size={16}
                  color={Colors.full_white}
                />
              </LinearGradient>
            </View>
            <View style={styles.premiumStatContent}>
              <Text style={styles.premiumStatLabel}>ITEMS:</Text>
              <Text style={styles.premiumStatValue}>{item.TotOrder}</Text>
            </View>
          </View>
          <View style={styles.premiumDivider} />
          <View style={styles.premiumStatItem}>
            <View style={styles.premiumIconWrapper}>
              <LinearGradient
                colors={[Colors.color_medium_green, Colors.primary_shades_bg_5]}
                style={styles.premiumIconGradient}>
                <Icon name="rupee-sign" size={16} color={Colors.full_white} />
              </LinearGradient>
            </View>
            <View style={styles.premiumStatContent}>
              <Text style={styles.premiumStatLabel}>AMOUNT:</Text>
              <Text style={styles.premiumStatValue}>
                {formatIndianCurrency(item.OrderVal)}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: 6,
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
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 20,
  },
  cardBody: {
    padding: 10,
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
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    zIndex: 1,
  },
  premiumIconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 14,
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
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsBold,
    lineHeight: 20,
  },
  premiumStatLabel: {
    fontSize: 11,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
    lineHeight: 18,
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
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.full_white + '20',
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RetailerApprovalCard;
