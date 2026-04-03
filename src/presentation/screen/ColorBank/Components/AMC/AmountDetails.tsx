import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import { IAMCAmountDetails } from '../../../../../domain/entities/AMC/BookingWiseAMCList';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface AmountDetailsProps {
  amountDetails: IAMCAmountDetails[];
}

export const AmountDetails = ({ amountDetails }: AmountDetailsProps) => {
  if (!amountDetails.length) return null;
  const data = amountDetails[0];

  return (
    <View style={styles.fixedFooter}>
      <View style={[styles.footerColumn, styles.rejectButton]}>
        <View style={styles.amountContainer}>
          <Icon
            name="rupee-sign"
            size={14}
            color={Colors.full_white}
            style={styles.icon}
          />
          <Text style={styles.footerAmount}>
            {formatIndianCurrency(data.proposed_amount)}
          </Text>
        </View>
        <Text style={styles.footerLabel}>Total Proposed Amount</Text>
      </View>
      <View style={[styles.footerColumn, styles.confirmButton]}>
        <View style={styles.amountContainer}>
          <Icon
            name="rupee-sign"
            size={14}
            color={Colors.full_white}
            style={styles.icon}
          />
          <Text style={styles.footerAmount}>
            {formatIndianCurrency(data.confirmed_amount)}
          </Text>
        </View>
        <Text style={styles.footerLabel}>Total Confirmed Amount</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  fixedFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    elevation: 8,
    shadowColor: Colors.color_dark_gray,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
  },
  footerColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
  },
  icon: {
    marginRight: 1,
    marginTop: 1,
  },
  footerAmount: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 16,
    letterSpacing: 0.5,
    lineHeight: 20,
  },
  footerLabel: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 11,
    opacity: 0.9,
    letterSpacing: 0.3,
    marginBottom: 10,
  },
  rejectButton: {
    backgroundColor: Colors.color_dark_red,
  },
  confirmButton: {
    backgroundColor: Colors.GreenColor,
  },
});
