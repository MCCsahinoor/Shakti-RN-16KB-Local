import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import CustomInputField from '../../../../components/AllInputs/CustomInputField';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import LinearGradient from 'react-native-linear-gradient';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { AccountsEntity } from '../../../../../domain/entities/AccountsWithBerger/BalListBillToLvlAcEntity';

interface ClosingBillToCardProps {
  item: AccountsEntity;
  summary: any;
  onAgreementCheckbox: (item: AccountsEntity, isChecked: boolean) => void;
  onDisagreementCheckbox: (item: AccountsEntity, isChecked: boolean) => void;
  onReasonChange: (item: AccountsEntity, text: string) => void;
  onSubmitConfirmation: (item: AccountsEntity) => void;
  onGetSOAreport: (retailerCode: string, dlr_bill_to: string) => void;
}

const ClosingBillToCard: React.FC<ClosingBillToCardProps> = ({
  item,
  summary,
  onAgreementCheckbox,
  onDisagreementCheckbox,
  onReasonChange,
  onSubmitConfirmation,
  onGetSOAreport,
}) => (
  <View style={styles.wrapper}>
    <CustomCards style={styles.container}>
      <LinearGradient
        style={{ borderRadius: 8 }}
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
          <TouchableOpacity
            onPress={() => onGetSOAreport(item.RTLR_CODE, item.dlr_bill_to)}
            style={styles.downloadContainer}>
            <View
              style={styles.downloadBackground}>
              <FontAwesome
                name="download"
                size={16}
                color={Colors.full_white}
                style={styles.downloadIcon}
              />
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.divider} />

      <View style={styles.balanceGrid}>
        <View style={styles.balanceRow}>
          <View style={[styles.balanceItem, styles.openingBox]}>
            <Text style={styles.balanceValue}>
              <Text style={styles.rupeeIcon}>₹</Text>{' '}
              {formatIndianCurrency(item.OPEN_AMT)}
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
          <View style={[styles.balanceItem, styles.crBox]}>
            <Text style={styles.balanceValue}>
              <Text style={styles.rupeeIcon}>₹</Text>{' '}
              {formatIndianCurrency(item.CR)}
            </Text>
            <Text style={styles.balanceLabel}>Total Cr</Text>
          </View>
          <View style={[styles.balanceItem, styles.drBox]}>
            <Text style={styles.balanceValue}>
              <Text style={styles.rupeeIcon}>₹</Text>{' '}
              {formatIndianCurrency(item.DR)}
            </Text>
            <Text style={styles.balanceLabel}>Total Dr</Text>
          </View>
        </View>
      </View>

      {/* Unconfirmed UI */}
      {item.confirmed_yn === 'N' && (
        <View style={styles.confirmationSection}>
          <View style={styles.checkboxItem}>
            <BouncyCheckbox
              fillColor={Colors.primary_shades_bg_5}
              unFillColor={Colors.primary_tints_bg_10}
              text={`I agree that the above mentioned closing details as on ${summary?.ason || '--'
                } is correct and I have no claim pending for settlement as on that day.`}
              textStyle={{
                fontSize: 12,
                fontFamily: Fonts.PoppinsRegular,
                color: Colors.textColor,
                lineHeight: 18,
                textDecorationLine: 'none',
              }}
              isChecked={item.acceptChecked || false}
              onPress={isChecked => onAgreementCheckbox(item, isChecked)}
            />
          </View>
          <View style={styles.checkboxItem}>
            <BouncyCheckbox
              fillColor={Colors.primary_shades_bg_5}
              unFillColor={Colors.primary_tints_bg_10}
              text="I disagree with the above statement and I have the following unsettled claims as noted below:"
              textStyle={{
                fontSize: 12,
                fontFamily: Fonts.PoppinsRegular,
                color: Colors.textColor,
                lineHeight: 18,
                textDecorationLine: 'none',
              }}
              isChecked={item.declineChecked || false}
              onPress={isChecked => onDisagreementCheckbox(item, isChecked)}
            />
          </View>
          {item.declineChecked && (
            <View style={styles.reasonInput}>
              <CustomInputField
                label="Reason"
                requiredStar={false}
                placeholder="Enter here..."
                value={item.declineReason}
                onChangeText={(text: string) => onReasonChange(item, text)}
                multiline={true}
                isFloatingLabel={false}
              />
            </View>
          )}
        </View>
      )}

      {/* Confirm Button in Card Footer */}
      {item.confirmed_yn === 'N' && (
        <TouchableOpacity
          style={[styles.confirmButton, { backgroundColor: Colors.GreenColor }]}
          onPress={() => onSubmitConfirmation(item)}>
          <Text style={styles.confirmButtonText}>Confirm </Text>
          <FontAwesome
            name="circle-arrow-right"
            size={16}
            color={Colors.full_white}
          />
        </TouchableOpacity>
      )}

      {/* Confirmed UI */}
      {item.confirmed_yn === 'Y' && (
        <View style={styles.confirmationSection}>
          {item.acceptChecked && (
            <Text style={styles.confirmationText}>
              I agree that the above mentioned closing details as on{' '}
              {summary?.ason || '--'} is correct and I have no claim pending for
              settlement as on that day.
            </Text>
          )}
          {item.declineChecked && (
            <>
              <Text style={styles.confirmationText}>
                I disagree with the above statement and I have the following
                unsettled claims as noted below:
              </Text>
              <CustomInputField
                label="Reason"
                requiredStar={false}
                placeholder="Enter here..."
                value={item.declineReason}
                onChangeText={() => { }}
                multiline={true}
                readOnly={true}
                isFloatingLabel={false}
              />
            </>
          )}
        </View>
      )}
    </CustomCards>
  </View>
);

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
    shadowOffset: { width: 0, height: 4 },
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
  downloadContainer: {
    marginRight: 0,
    marginLeft: 10,
  },
  downloadBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    backgroundColor: Colors.full_white + '20',
  },
  downloadIcon: {
    // marginLeft: 2,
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
    shadowOffset: { width: 0, height: 2 },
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
  checkboxItem: {
    marginBottom: 10,
    backgroundColor: Colors.full_white,
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
  },
  reasonInput: {
    marginTop: 10,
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
    position: 'absolute',
    left: 12,
  },
  billToStatsText: {
    color: Colors.full_white,
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.9,
  },
  confirmationText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    lineHeight: 18,
    marginBottom: 12,
    backgroundColor: Colors.full_white,
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
  },
  confirmationTextContent: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 18,
    fontWeight: '600',
  },
  confirmationLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
    lineHeight: 18,
    fontWeight: '600',
  },
});

export default ClosingBillToCard;
