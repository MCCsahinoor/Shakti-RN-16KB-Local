import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import CustomButton from '../../../../components/AllInputs/CustomButtons';

interface CCDistOrderApprovalFooterProps {
  totalOrderValue: number;
  isOrderHistory: boolean;
  orderStatus: string;
  onReject: () => void;
  onApprove: () => void;
  isSubmitting: boolean;
}

const CCDistOrderApprovalFooter: React.FC<CCDistOrderApprovalFooterProps> = ({
  totalOrderValue,
  isOrderHistory,
  orderStatus,
  onReject,
  onApprove,
  isSubmitting,
}) => {
  return (
    <View style={styles.footerContainer}>
      {/* Total Value Section - Always Show */}
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.totalValueGradient}>
        <View style={styles.totalValueContent}>
          <View style={styles.totalValueLeft}>
            <Text style={styles.totalValueLabel}>Total Order Amount</Text>
            <Text style={styles.totalValueSubtext}>(DNP - Discount + Tax)</Text>
          </View>
          <View style={styles.totalValueRight}>
            <Text style={styles.totalValueAmount}>
              ₹{formatIndianCurrency(totalOrderValue)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Action Buttons - Only show for non-history and confirmed orders */}
      {!isOrderHistory && orderStatus === 'Confirmed' && (
        <View style={styles.actionButtonsContainer}>
          <View style={styles.actionButtonWrapper}>
            <CustomButton
              title="REJECT"
              onPress={onReject}
              isAPICall={false}
              disabled={isSubmitting}
              radius={8}
              fontSize={12}
              paddingVertical={10}
              paddingHorizontal={20}
              type="Flat"
              bgColor={Colors.RedColor}
              useGradient={true}
              gradientColors={[Colors.RedColor, Colors.color_dark_red]}
            />
          </View>
          <View style={styles.actionButtonWrapper}>
            <CustomButton
              title="APPROVE"
              onPress={onApprove}
              isAPICall={false}
              disabled={isSubmitting}
              radius={8}
              fontSize={12}
              paddingVertical={10}
              paddingHorizontal={20}
              type="Flat"
              bgColor={Colors.GreenColor}
              useGradient={true}
              gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    paddingHorizontal: 10,
  },
  totalValueGradient: {
    borderRadius: 6,
    marginBottom: 6,
    marginTop: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  totalValueContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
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
    fontSize: 9,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsRegular,
  },
  totalValueAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  actionButtonWrapper: {
    flex: 1,
  },
});

export default CCDistOrderApprovalFooter;
