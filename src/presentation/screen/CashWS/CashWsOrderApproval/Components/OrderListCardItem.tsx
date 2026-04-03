import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import { GetOrderListDataProps } from '../../../../../domain/entities/OrderAcceptence/GetOrderListData';

interface OrderListCardItemProps {
  item: Partial<GetOrderListDataProps>;
  onPress?: (item: GetOrderListDataProps) => void;
  showArrowButton?: boolean;
}

const OrderListCardItem = ({ item, onPress, showArrowButton }: OrderListCardItemProps) => {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return Colors.GreenColor;
      case 'canceled':
        return Colors.RedColor;
      case 'invoice generated':
      default:
        return Colors.color_yellow || Colors.color_gray;
    }
  };

  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={styles.gradientHeader}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.headerTitleContainer}>
              <Icon
                name="clipboard-list"
                size={14}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.headerTitle}>{item.oh_display_id || '-'}</Text>
            </View>

            {(item.oh_status && item.oh_status.trim() !== '') && (
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.oh_status) }]}>
                <Text style={styles.statusText}>{item.oh_status}</Text>
              </View>
            )}

            {showArrowButton && (
              <TouchableOpacity
                onPress={() => {
                  if (
                    item.oh_hdr_id !== undefined &&
                    item.r_name !== undefined &&
                    item.r_display_id !== undefined &&
                    item.oh_dist_code !== undefined
                  )
                    onPress?.(item as GetOrderListDataProps);
                }}
                activeOpacity={0.6}
                style={styles.arrowButton}
              >
                <View style={styles.arrowButtonInner}>
                  <Ionicons
                    name="arrow-redo-outline"
                    color={Colors.full_white}
                    size={18}
                  />
                </View>
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.lineItem}>
            <View style={styles.iconWrapper}>
              <Icon name="calendar-check" size={14} color={Colors.primary_shades_bg_3} />
            </View>
            <Text style={styles.label}>Confirmed On: </Text>
            <Text style={styles.value}>{item.ConfirmedOn || '-'}</Text>
          </View>

          <View style={styles.lineItem}>
            <View style={styles.iconWrapper}>
              <Icon name="user-tag" size={12.5} color={Colors.primary_shades_bg_3} />
            </View>
            <Text style={styles.label}>Distributor: </Text>
            <Text style={styles.value}>{item.Distributor || '-'}</Text>
          </View>

          <View style={styles.lineItem}>
            <View style={styles.iconWrapper}>
              <Icon name="file-invoice" size={14} color={Colors.primary_shades_bg_3} />
            </View>
            <Text style={styles.label}>Invoice ID: </Text>
            <Text style={styles.value}>{item.ih_invoice_display_id || "-"}</Text>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  container: {
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    padding: 0,
    elevation: 2,
  },
  gradientHeader: {
    borderRadius: 8
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    marginRight: 6,
  },
  headerTitle: {
    color: Colors.full_white,
    fontSize: 14,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 15,
  },
  statusText: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  arrowButton: {
    marginLeft: 8,
  },
  arrowButtonInner: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  contentContainer: {
    padding: 10,
    gap: 4,
  },
  lineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  iconWrapper: {
    width: 18,
    // alignItems: 'center',
    // justifyContent: 'center',
    marginRight: 6,
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
  },
  value: {
    fontSize: 11.5,
    fontFamily: Fonts.RobotoRegular,
    color: Colors.textColor,
    opacity: 0.9,
  },
});

export default OrderListCardItem;
