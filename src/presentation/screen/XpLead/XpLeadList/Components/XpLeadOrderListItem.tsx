import React from 'react';
import {TouchableOpacity, View, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import {XpLeadOrderHeaderListResponse} from '../../../../../domain/entities/XpLeadEntry/XpLeadOrderHeaderList.entities';

type Props = {
  order: XpLeadOrderHeaderListResponse;
  styles: any;
  onPress: () => void;
};

const XpLeadOrderListItem = ({order, styles, onPress}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={{marginBottom: 10}}>
      <CustomCards>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.modernOrderHeader}>
          <View style={styles.orderHeaderContent}>
            <Icon
              name="cart-outline"
              size={16}
              color={Colors.full_white}
              style={{marginRight: 6}}
            />
            <Text style={styles.orderIdText}>{order.OrderId}</Text>
          </View>
          <Icon name="chevron-forward" size={20} color={Colors.full_white} />
        </LinearGradient>
        <View style={styles.modernOrderBody}>
          <View style={styles.orderInfoGrid}>
            <View style={styles.orderGridItem}>
              <View style={styles.smallIconContainer}>
                <Icon
                  name="calendar-outline"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.orderInfoLabel}>Order Date</Text>
                <Text style={styles.orderInfoValue}>
                  {order.OrderDate || '--'}
                </Text>
              </View>
            </View>
            <View style={styles.orderGridItem}>
              <View style={styles.smallIconContainer}>
                <Icon
                  name="checkmark-done-outline"
                  size={14}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={{flex: 1}}>
                <Text style={styles.orderInfoLabel}>Status</Text>
                <Text style={styles.orderInfoValue}>
                  {order.OrderStatus.toUpperCase() || '--'}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.orderValueContainer}>
            <View style={styles.orderValueBadge}>
              <Icon
                name="wallet-outline"
                size={16}
                color={Colors.primary_shades_bg_5}
                style={{marginRight: 6}}
              />
              <Text style={styles.orderValueLabel}>Total Value</Text>
            </View>
            <Text style={styles.orderValueAmount}>{`₹${formatIndianCurrency(
              order.FinalValue || 0,
            )}`}</Text>
          </View>
        </View>
      </CustomCards>
    </TouchableOpacity>
  );
};

export default XpLeadOrderListItem;
