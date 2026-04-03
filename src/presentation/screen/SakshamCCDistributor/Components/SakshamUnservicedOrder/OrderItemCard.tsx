import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import {InvoiceUnservicedOrderItem} from '../../../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedOrdersResponse.entities';
import {COMMON_APP_ROUTE_NAME} from '../../../../routes/CommonAppRoutes';

interface OrderItemCardProps {
  orderList: InvoiceUnservicedOrderItem[];
  navigation: any;
  rtlrInfo: any;
  styles: any;
}

const OrderItemCard: React.FC<OrderItemCardProps> = ({
  orderList,
  navigation,
  rtlrInfo,
  styles,
}) => {
  const order = orderList[0];
  return (
    <View style={styles.cardWrapper}>
      <CustomCards>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('MainStack', {
              screen: COMMON_APP_ROUTE_NAME.SakshamUnservicedOrderDetails,
              params: {
                orderItem: orderList,
                rtlrInfo: rtlrInfo,
              },
            })
          }
          activeOpacity={0.9}
          style={{padding: 0}}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 16,
            }}>
            <View style={{flexDirection: 'row', alignItems: 'center', flex: 1}}>
              <View
                style={{
                  backgroundColor: Colors.primary_shades_bg_3,
                  borderRadius: 20,
                  width: 40,
                  height: 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 12,
                }}>
                <FontAwesome5
                  name="shopping-cart"
                  size={20}
                  color={Colors.full_white}
                />
              </View>
              <View style={{flex: 1}}>
                <Text
                  style={{
                    color: Colors.primary_shades_bg_5,
                    fontSize: 14,
                    marginBottom: 2,
                    fontFamily: Fonts.PoppinsSemiBold,
                    lineHeight: 22,
                  }}>
                  {order.OhDisplayId || '--'}
                </Text>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <IonIcon
                    name="calendar-outline"
                    size={14}
                    color={Colors.primary_shades_bg_2}
                    style={{marginRight: 4}}
                  />
                  <Text
                    style={{
                      color: Colors.primary_shades_bg_2,
                      fontSize: 11,
                      fontFamily: Fonts.PoppinsMedium,
                      lineHeight: 16,
                    }}>
                    {order.OhConfirmedOn || '--'}
                  </Text>
                </View>
              </View>
            </View>
            <IonIcon
              name="arrow-redo-outline"
              size={22}
              color={Colors.primary_shades_bg_5}
              style={{marginLeft: 10}}
            />
          </View>
        </TouchableOpacity>
      </CustomCards>
    </View>
  );
};

export default OrderItemCard;
