import React from 'react';
import {View, StyleSheet, Text} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {IBookingWiseAMCList} from '../../../../../domain/entities/AMC/BookingWiseAMCList';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../../components/CustomCards';

interface BookingWiseAMCItemProps {
  item: IBookingWiseAMCList;
  updateDealerAMCConfirmation: (amcId: string, flag: string) => void;
  isAMCConfirmationLoading?: boolean;
}

export const BookingWiseAMCItem = ({
  item,
  updateDealerAMCConfirmation,
  isAMCConfirmationLoading = false,
}: BookingWiseAMCItemProps) => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.periodContainer}>
              <Icon
                name="calendar-alt"
                size={14}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.periodText}>
                {item.cam_amc_start_date} - {item.cam_amc_end_date}
              </Text>
            </View>
            <View style={styles.refundContainer}>
              <Text style={styles.refundAmount}>
                <Icon
                  name="rupee-sign"
                  size={14}
                  color={Colors.full_white}
                  style={styles.headerIcon}
                />
                {formatIndianCurrency(item.cam_inv_amt)}
              </Text>
              <Text style={styles.label}>AMC Amount</Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {(item.cam_service_type || '-').toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Icon
                name="id-card"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Booking ID</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.cam_booking_id}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="warehouse"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Depot</Text>
                <Text style={styles.detailValue}>{item.depot_name || '-'}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="store"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Dealer</Text>
                <Text style={styles.detailValue}>
                  {item.dealer_name || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="calendar-check"
                size={15}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Installation Date</Text>
                <Text style={styles.detailValue}>
                  {item.bk_installed_date || '-'}
                </Text>
              </View>
            </View>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="map-marker-alt"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View style={styles.addressContainer}>
                <Text style={styles.detailLabel}>Installation Address</Text>
                <Text style={styles.detailValue}>
                  {item.installation_address || '-'}
                </Text>
              </View>
            </View>
          </View>

          {item.inv_invoice_no && (
            <View style={styles.invoiceSection}>
              <View style={styles.typeContainer}>
                <Icon
                  name="receipt"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <Text style={styles.detailLabel} numberOfLines={2}>
                  Invoice Details:
                </Text>
                <Text style={styles.typeValue}>
                  {item.inv_invoice_no} of {item.invd_value} on{' '}
                  {item.inv_invoice_dt}
                </Text>
              </View>
            </View>
          )}

          <View style={styles.confirmationSection}>
            {item.cam_dm_confirmation && item.cam_dm_confirmation_date && (
              <View style={styles.confirmationItem}>
                <Icon
                  name="check-circle"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <Text style={styles.confirmationLabel}>
                  DEPOT Confirmation:
                </Text>
                <Text style={styles.confirmationValue}>
                  {item.cam_dm_confirmation} on {item.cam_dm_confirmation_date}
                </Text>
              </View>
            )}

            {item.cam_dealer_confirmation_date && (
              <View style={styles.confirmationItem}>
                <Icon
                  name="check-circle"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <Text style={styles.confirmationLabel}>
                  Dealer Confirmation:
                </Text>
                <Text style={styles.confirmationValue}>
                  {item.cam_dealer_confirm} on{' '}
                  {item.cam_dealer_confirmation_date}
                </Text>
              </View>
            )}

            {item.cam_tsi_confirmation_date && (
              <View style={styles.confirmationItem}>
                <Icon
                  name="check-circle"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <Text style={styles.confirmationLabel}>TSI Confirmation:</Text>
                <Text style={styles.confirmationValue}>
                  {item.cam_tsi_confirmation} on{' '}
                  {item.cam_tsi_confirmation_date}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.payableAmountSection}>
            <View style={styles.payableAmountContainer}>
              <Text style={styles.payableAmountLabel}>Payable Amount:</Text>
              <Text style={styles.payableAmountValue}>
                ₹{formatIndianCurrency(item.payable_amount)}
              </Text>
            </View>
          </View>

          {item.cur_fin_yr === 'Y' && (
            <View style={styles.actionButtonsContainer}>
              <View style={styles.buttonWrapper}>
                {item.cam_dealer_confirm === '' && (
                  <View style={styles.buttonContainer}>
                    <CustomButtons
                      title="No Service"
                      onPress={() => {
                        updateDealerAMCConfirmation(item.cam_amc_id, 'N');
                      }}
                      isAPICall={false}
                      disabled={isAMCConfirmationLoading}
                      radius={6}
                      fontSize={12}
                      paddingVertical={8}
                      paddingHorizontal={12}
                      type="Raised"
                      bgColor={Colors.color_red}
                      fontFamily={Fonts.PoppinsMedium}
                    />
                  </View>
                )}
                {(item.cam_dealer_confirm === '' ||
                  item.cam_dealer_confirm === 'No Service') && (
                  <View style={styles.buttonContainer}>
                    <CustomButtons
                      title="Confirm AMC"
                      onPress={() => {
                        updateDealerAMCConfirmation(item.cam_amc_id, 'Y');
                      }}
                      isAPICall={false}
                      disabled={isAMCConfirmationLoading}
                      radius={6}
                      fontSize={12}
                      paddingVertical={8}
                      paddingHorizontal={12}
                      type="Raised"
                      bgColor={Colors.GreenColor}
                      fontFamily={Fonts.PoppinsMedium}
                    />
                  </View>
                )}
              </View>
            </View>
          )}
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  periodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  refundContainer: {
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  periodText: {
    fontSize: 10,
    color: Colors.full_white,
    fontWeight: '500',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  refundAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  label: {
    fontSize: 8,
    color: Colors.full_white,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
  },
  contentContainer: {
    padding: 8,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
  },
  detailIcon: {
    marginRight: 5,
    width: 16,
    marginTop: 2,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginBottom: 1,
    fontFamily: Fonts.PoppinsMedium,
  },
  detailValue: {
    fontSize: 12,
    color: Colors.textColor,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
    paddingRight: 5,
  },
  addressContainer: {
    flex: 1,
  },
  invoiceSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  typeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginVertical: 5,
    marginHorizontal: 5,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    textTransform: 'uppercase',
  },
  typeValue: {
    opacity: 0.8,
    fontFamily: Fonts.RobotoRegular,
    marginLeft: 4,
  },
  confirmationSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  confirmationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    paddingHorizontal: 4,
  },
  confirmationLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 22,
  },
  confirmationValue: {
    fontSize: 12,
    color: Colors.textColor,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 22,
  },
  payableAmountSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  payableAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.GreenColor + '10',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
  },
  payableAmountLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  payableAmountValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 22,
  },
  actionButtonsContainer: {
    marginTop: 'auto',
    paddingTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  actionButtonText: {
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 12,
  },
  badge: {
    backgroundColor: Colors.full_white + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: Colors.full_white + '40',
    minWidth: 'auto',
  },
  badgeText: {
    color: Colors.full_white,
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 16,
  },
});
