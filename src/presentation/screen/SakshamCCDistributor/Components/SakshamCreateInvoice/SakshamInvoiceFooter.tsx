import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';

interface SakshamInvoiceFooterProps {
  cartArrayState: any[];
  totalOrderValue: number;
  openOrderCartModal: () => void;
}

const SakshamInvoiceFooter: React.FC<SakshamInvoiceFooterProps> = ({
  cartArrayState,
  totalOrderValue,
  openOrderCartModal,
}) => {
  if (cartArrayState.length === 0) {
    return null;
  }

  return (
    <LinearGradient
      colors={[Colors.color_dark_green, Colors.GreenColor]}
      style={styles.gradientContainer}>
      <TouchableOpacity style={styles.footerButton} activeOpacity={0.8}>
        <View style={styles.footerContent}>
          <View style={styles.footerLeft}>
            <Text style={styles.footerButtonText}>Total Ordered Amount</Text>
            <Text style={styles.footerSubText}>(DNP - Discount + Tax)</Text>
          </View>
          <View style={styles.footerRight}>
            <Text style={styles.footerAmount}>
              ₹{formatIndianCurrency(totalOrderValue)}
            </Text>
            <TouchableOpacity
              style={styles.cartIconContainer}
              onPress={openOrderCartModal}
              activeOpacity={0.8}>
              <Ionicons name="cart" size={20} color={Colors.full_white} />
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {cartArrayState.length}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    overflow: 'hidden',
  },
  footerButton: {
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLeft: {
    flex: 1,
  },
  footerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  footerButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 2,
  },
  footerAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
  },
  footerSubText: {
    fontSize: 9,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsRegular,
  },
  cartIconContainer: {
    position: 'relative',
    padding: 8,
    backgroundColor: Colors.full_white + '20',
    borderRadius: 12,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: Colors.RedColor,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.full_white,
  },
  cartBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
  },
});

export default SakshamInvoiceFooter;
