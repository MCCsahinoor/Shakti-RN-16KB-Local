import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {Colors, Fonts} from '../../../../theme/theme';
import {CNDetailsItem} from '../../../../../domain/entities/ValueToken/CNDetailsResponse.entities';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import moment from 'moment';

interface ValueTokenDetailCardProps {
  item: CNDetailsItem;
  index: number;
}

const ValueTokenDetailCard: React.FC<ValueTokenDetailCardProps> = ({
  item,
  index,
}) => {
  return (
    <View key={index} style={styles.cardContainer}>
      <View style={styles.row}>
        <View style={styles.leftSection}>
          <Text style={styles.paymentDate} numberOfLines={1}>
            {item.PaymentDate
              ? moment(item.PaymentDate).format('DD MMM, YYYY')
              : '-'}
          </Text>
          <Text style={styles.productName} numberOfLines={1}>
            {item.ProductName || '-'}
          </Text>
        </View>
        <View style={styles.rightSection}>
          <Text style={styles.token} numberOfLines={1}>
            {item.Token || '-'}
          </Text>
          <View style={styles.amountRow}>
            <Icon
              name="rupee-sign"
              size={14}
              color={Colors.primary_shades_bg}
              style={{marginRight: 2}}
            />
            <Text style={styles.amount}>
              {formatIndianCurrency(item.Amt || 0)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    marginBottom: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '18',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
    justifyContent: 'center',
  },
  paymentDate: {
    color: '#171515',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsMedium,
  },
  productName: {
    color: Colors.primary_shades_bg,
    fontSize: 11,
    marginTop: 2,
    fontFamily: Fonts.PoppinsMedium,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 90,
    marginLeft: 10,
  },
  token: {
    color: Colors.primary_shades_bg_3,
    fontSize: 10,
    textAlign: 'right',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
    opacity: 0.93,
    letterSpacing: 0.5,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amount: {
    color: Colors.primary_shades_bg,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'right',
    fontFamily: Fonts.PoppinsBold,
  },
});

export default ValueTokenDetailCard;
