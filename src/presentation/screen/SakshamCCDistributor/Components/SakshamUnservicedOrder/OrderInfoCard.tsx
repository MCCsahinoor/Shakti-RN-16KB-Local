import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import {Colors, Fonts} from '../../../../theme/theme';

interface OrderInfoCardProps {
  orderId?: string;
  orderDate?: string;
}

const OrderInfoCard: React.FC<OrderInfoCardProps> = ({orderId, orderDate}) => (
  <View style={{padding: 10}}>
    <CustomCards>
      <LinearGradient colors={[Colors.full_white, '#fffbe6']}>
        <View style={styles.premiumOrderInfoCard}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons
              name="cart-outline"
              size={22}
              color="#C28811"
              style={{marginRight: 6}}
            />
            <Text style={styles.premiumOrderId}>{orderId}</Text>
          </View>
          <View style={{flex: 1}} />
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Ionicons
              name="calendar-outline"
              size={18}
              color="#C28811"
              style={{marginRight: 6}}
            />
            <Text style={styles.premiumOrderDate}>{orderDate}</Text>
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  premiumOrderInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: 'transparent',
    marginHorizontal: 6,
    shadowColor: '#C28811',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  premiumOrderId: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
    marginRight: 6,
    letterSpacing: 0.2,
  },
  premiumOrderDate: {
    fontSize: 12,
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '600',
    letterSpacing: 0.1,
    lineHeight: 18,
  },
});

export default OrderInfoCard;
