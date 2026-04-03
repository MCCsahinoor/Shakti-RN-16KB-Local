import React from 'react';
import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';
import {Colors, Fonts} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import LinearGradient from 'react-native-linear-gradient';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';

interface HistoryItem {
  RTLR_NAME: string;
  RTLR_CODE: string;
  account_or_bill_to: string;
  O_AMT: string;
  C_AMT: string;
  D_AMT: string;
  AMT: string;
  acceptChecked: boolean;
  declineChecked: boolean;
  declineReason: string;
  confirmed_yn: string;
  total_cc_bill_to?: string;
  total_bill_to?: string;
}

interface ClosingConfirmationHistoryCardProps {
  item: HistoryItem;
  index: number;
  onGoToBillTo: (item: HistoryItem) => void;
}

const ClosingConfirmationHistoryCard: React.FC<
  ClosingConfirmationHistoryCardProps
> = ({item, index, onGoToBillTo}) => {
  return (
    <View style={styles.wrapper} key={index}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.dealerContainer}>
              <FontAwesome
                name="store"
                size={16}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.dealerName}>{item.RTLR_NAME}</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.approvalLevel}>
          <View style={styles.approvalLevelContainer}>
            <Text style={styles.approvalLevelLabel}>Approval Level: </Text>
            <Text style={styles.approvalLevelValue}>
              {item?.account_or_bill_to
                ? item?.account_or_bill_to === 'A'
                  ? 'Account'
                  : 'Bill To'
                : '--'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.balanceGrid}>
          <View style={styles.balanceRow}>
            <View style={[styles.balanceItem, styles.openingBox]}>
              <Text style={styles.balanceValue}>
                <Text style={styles.rupeeIcon}>₹</Text>{' '}
                {formatIndianCurrency(item.O_AMT)}
              </Text>
              <Text style={styles.balanceLabel}>Opening Balance</Text>
            </View>

            <View style={[styles.balanceItem, styles.closingBox]}>
              <Text style={styles.balanceValue}>
                <Text style={styles.rupeeIcon}>₹</Text>{' '}
                {formatIndianCurrency(item.AMT)}
              </Text>
              <Text style={styles.balanceLabel}>Closing Balance</Text>
            </View>
          </View>
          <View style={styles.balanceRow}>
            <View style={[styles.balanceItem, styles.drBox]}>
              <Text style={styles.balanceValue}>
                <Text style={styles.rupeeIcon}>₹</Text>{' '}
                {formatIndianCurrency(item.D_AMT)}
              </Text>
              <Text style={styles.balanceLabel}>Total Dr</Text>
            </View>
            <View style={[styles.balanceItem, styles.crBox]}>
              <Text style={styles.balanceValue}>
                <Text style={styles.rupeeIcon}>₹</Text>{' '}
                {formatIndianCurrency(item.C_AMT)}
              </Text>
              <Text style={styles.balanceLabel}>Total Cr</Text>
            </View>
          </View>
        </View>

        {item.account_or_bill_to === 'A' && (
          <View style={styles.confirmationSection}>
            {item.acceptChecked && (
              <View style={styles.confirmationText}>
                <Text style={styles.confirmationTextContent}>
                  I agree that the above mentioned closing details is correct
                  and I have no claim pending for settlement as on that day.
                </Text>
              </View>
            )}
            {item.declineChecked && (
              <>
                <View style={styles.confirmationText}>
                  <Text style={styles.confirmationTextContent}>
                    I disagree with the above statement and I have the following
                    unsettled claims as noted below:
                  </Text>
                </View>
                <View style={styles.reasonInput}>
                  <View style={styles.reasonTextContainer}>
                    <Text style={styles.reasonLabel}>Reason: </Text>
                    <Text style={styles.reasonTextContent}>
                      {item.declineReason}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>
        )}

        {item.account_or_bill_to === 'B' && (
          <>
            {item.confirmed_yn === 'Y' && (
              <View style={styles.billToStats}>
                <Text style={styles.billToStatsLabel}>Confirmed/Total: </Text>
                <Text style={styles.billToStatsValue}>
                  <Text style={styles.rupeeIcon}>₹</Text>{' '}
                  {formatIndianCurrency(item.total_cc_bill_to || '0')} /{' '}
                  <Text style={styles.rupeeIcon}>₹</Text>{' '}
                  {formatIndianCurrency(item.total_bill_to || '0')}
                </Text>
              </View>
            )}
            <TouchableOpacity
              style={[
                styles.confirmButton,
                {backgroundColor: Colors.primary_shades_bg_5},
              ]}
              onPress={() => onGoToBillTo(item)}>
              <Text style={styles.confirmButtonText}>
                Billto Details{' '}
                <FontAwesome
                  name="circle-arrow-right"
                  size={12}
                  color={Colors.full_white}
                />
              </Text>
            </TouchableOpacity>
          </>
        )}
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 10,
    padding: 0,
    elevation: 4,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    alignItems: 'center',
  },
  dealerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dealerName: {
    fontSize: 13,
    lineHeight: 18,
    color: Colors.full_white,
    fontWeight: '500',
    fontFamily: Fonts.PoppinsSemiBold,
    flex: 1,
  },
  headerIcon: {
    marginRight: 8,
  },
  approvalLevel: {
    padding: 6,
    backgroundColor: Colors.primary_tints_bg_10 + '20',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '15',
    marginVertical: 6,
  },
  balanceGrid: {
    gap: 6,
    marginVertical: 6,
    marginHorizontal: 8,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  balanceItem: {
    flex: 1,
    alignItems: 'center',
    padding: 6,
    borderRadius: 6,
    backgroundColor: Colors.full_white,
    borderWidth: 1.5,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  openingBox: {
    borderColor: Colors.primary_shades_bg_3,
    backgroundColor: Colors.primary_shades_bg_3 + '10',
  },
  crBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  drBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  closingBox: {
    borderColor: Colors.primary_shades_bg_3,
    backgroundColor: Colors.primary_shades_bg_3 + '10',
  },
  balanceValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    fontWeight: '600',
  },
  rupeeIcon: {
    fontSize: 11,
    marginRight: 2,
  },
  balanceLabel: {
    fontSize: 9,
    color: Colors.textColor,
    opacity: 0.8,
    marginTop: 1,
    fontFamily: Fonts.PoppinsMedium,
  },
  confirmationSection: {
    padding: 10,
    backgroundColor: Colors.primary_tints_bg_10 + '10',
  },
  confirmationText: {
    marginBottom: 10,
    backgroundColor: Colors.full_white,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
  },
  confirmationTextContent: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    lineHeight: 18,
  },
  reasonInput: {
    marginTop: 10,
  },
  reasonTextContainer: {
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.RedColor,
    backgroundColor: Colors.full_white,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reasonLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
  },
  reasonTextContent: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    lineHeight: 18,
    fontWeight: '800',
  },
  confirmButton: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  confirmButtonText: {
    color: Colors.full_white,
    fontSize: 13,
    fontFamily: Fonts.PoppinsSemiBold,
    fontWeight: '600',
  },
  billToStats: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    marginHorizontal: 8,
    marginBottom: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: Colors.full_white,
  },
  billToStatsLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontWeight: '500',
  },
  billToStatsValue: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    fontWeight: '600',
  },
  approvalLevelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 6,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: Colors.full_white,
  },
  approvalLevelLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_gray,
    fontWeight: '500',
  },
  approvalLevelValue: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
    fontWeight: '600',
  },
});

export default ClosingConfirmationHistoryCard;
