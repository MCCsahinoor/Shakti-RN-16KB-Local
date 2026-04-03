import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';

interface SakshamOrderApprovalFooterProps {
  totalOrderValue: number;
  historyFlag: string;
  status: string;
  onReject: () => void;
  onApprove: () => void;
}

const SakshamOrderApprovalFooter: React.FC<SakshamOrderApprovalFooterProps> = ({
  totalOrderValue,
  historyFlag,
  status,
  onReject,
  onApprove,
}) => {
  return (
    <View style={styles.footerContainer}>
      {/* Total Value Section - Always Show */}
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.totalValueGradient}>
        <View style={styles.totalValueContent}>
          <View style={styles.totalValueLeft}>
            <Text style={styles.totalValueLabel}>Total Order Value</Text>
            <Text style={styles.totalValueSubtext}>(DNP - Discount + Tax)</Text>
          </View>
          <View style={styles.totalValueRight}>
            <Text style={styles.totalValueAmount}>
              ₹{formatIndianCurrency(totalOrderValue)}
            </Text>
          </View>
        </View>
      </LinearGradient>

      {historyFlag === '0' && status === 'Confirmed' && (
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.rejectButton]}
            onPress={onReject}
            activeOpacity={0.8}>
            <Text style={styles.actionButtonText}>REJECT</Text>
            <Text style={styles.actionButtonSubtext}>
              (From Own Stock / No Service)
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.approveButton]}
            onPress={onApprove}
            activeOpacity={0.8}>
            <Text style={styles.actionButtonText}>APPROVE</Text>
            <Text style={styles.actionButtonSubtext}>
              (For Placing Order To Berger)
            </Text>
          </TouchableOpacity>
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
  actionButtonsContainer: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: 'center',
    elevation: 1,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  rejectButton: {
    backgroundColor: Colors.color_dark_red,
  },
  approveButton: {
    backgroundColor: Colors.GreenColor,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 0,
  },
  actionButtonSubtext: {
    fontSize: 8,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
  },
});

export default SakshamOrderApprovalFooter;
