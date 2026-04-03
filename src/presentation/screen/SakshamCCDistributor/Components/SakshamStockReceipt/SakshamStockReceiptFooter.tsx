import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import CustomButton from '../../../../components/AllInputs/CustomButtons';

interface SakshamStockReceiptFooterProps {
  totalOrderValue: number;
  MaterialReceivedYN: boolean;
  isSubmitting: boolean;
  onSubmit: () => void;
}

const SakshamStockReceiptFooter: React.FC<SakshamStockReceiptFooterProps> = ({
  totalOrderValue,
  MaterialReceivedYN,
  isSubmitting,
  onSubmit,
}) => {
  return (
    <View style={styles.footerContainer}>
      {/* Total Value Section */}
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.totalValueGradient}>
        <View style={styles.totalValueContent}>
          <View style={styles.totalValueLeft}>
            <Text style={styles.totalValueLabel}>Total Order Value</Text>
            <Text style={styles.totalValueSubtext}>Stock Receipt Amount</Text>
          </View>
          <View style={styles.totalValueRight}>
            <Text style={styles.totalValueAmount}>
              ₹{formatIndianCurrency(totalOrderValue)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Submit Button Section */}
      {!MaterialReceivedYN && (
        <View style={styles.submitButtonContainer}>
          <CustomButton
            title={'SUBMIT'}
            onPress={onSubmit}
            isAPICall={false}
            disabled={isSubmitting}
            radius={6}
            fontSize={12}
            paddingVertical={10}
            paddingHorizontal={14}
            type="Flat"
            iconName="send-o"
            iconFamily="FontAwesome"
            iconPosition="left"
            bgColor={Colors.GreenColor}
            fontFamily={Fonts.PoppinsSemiBold}
            useGradient={true}
            gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    paddingHorizontal: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  totalValueGradient: {
    borderRadius: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  totalValueContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 6,
    marginTop: 6,
  },
  totalValueLeft: {
    flex: 1,
  },
  totalValueRight: {
    alignItems: 'flex-end',
  },
  totalValueLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 0,
  },
  totalValueSubtext: {
    fontSize: 8,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsRegular,
  },
  totalValueAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
  },
  submitButtonContainer: {
    marginBottom: 8,
  },
});

export default SakshamStockReceiptFooter;
