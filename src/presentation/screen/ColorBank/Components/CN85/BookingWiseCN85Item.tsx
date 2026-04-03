import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {IBookingWiseCN85Details} from '../../../../../domain/entities/CN85/BookingWiseCN85Details';
import Icon from 'react-native-vector-icons/FontAwesome5';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import CustomCards from '../../../../components/CustomCards';

interface BookingWiseCN85ItemProps {
  item: IBookingWiseCN85Details;
}

const BookingWiseCN85Item: React.FC<BookingWiseCN85ItemProps> = ({item}) => {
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
              <Text style={styles.periodText}>{item.target_Period || '-'}</Text>
            </View>
            <View style={styles.refundContainer}>
              <Text style={styles.refundAmount}>
                <Icon
                  name="rupee-sign"
                  size={14}
                  color={Colors.full_white}
                  style={styles.headerIcon}
                />
                {formatIndianCurrency(item.proposed_refund_amount)}
              </Text>
              <Text style={styles.label}>Proposed Refund</Text>
            </View>
            <View style={styles.statusContainer}>
              <Text style={styles.statusText}>{item.Status || '-'}</Text>
              <Text style={styles.label}>Status</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Icon
                name="id-card"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Booking ID</Text>
                <Text style={styles.detailValue}>
                  {item.bk_booking_id || '-'}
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
                size={14}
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

          <View style={styles.volumeSection}>
            <View style={styles.typeContainer}>
              <Icon
                name="layer-group"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <Text style={styles.typeLabel}>Type:</Text>
              <Text style={styles.typeValue}>
                {item.single_volume_type || '-'}
              </Text>
            </View>
            <View style={styles.volumeContainer}>
              <View style={[styles.volumeItem, styles.targetBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.single_target_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Target {item.single_uom || '(Rs.)'}
                </Text>
              </View>
              <View style={[styles.volumeItem, styles.actualBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.single_achived_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Actual {item.single_uom || '(Rs.)'}
                </Text>
              </View>
              <View style={[styles.volumeItem, styles.pendingBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.single_pending_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Pending {item.single_uom || '(Rs.)'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.volumeSection}>
            <View style={styles.typeContainer}>
              <Icon
                name="layer-group"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <Text style={styles.typeLabel}>Type:</Text>
              <Text style={styles.typeValue}>
                {item.dual_volume_type || '-'}
              </Text>
            </View>
            <View style={styles.volumeContainer}>
              <View style={[styles.volumeItem, styles.targetBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.dual_target_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Target {item.dual_uom || '(Rs.)'}
                </Text>
              </View>
              <View style={[styles.volumeItem, styles.actualBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.dual_achived_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Actual {item.dual_uom || '(Rs.)'}
                </Text>
              </View>
              <View style={[styles.volumeItem, styles.pendingBox]}>
                <Text style={styles.volumeValue}>
                  {formatIndianCurrency(item.dual_pending_volume)}
                </Text>
                <Text style={styles.volumeLabel}>
                  Pending {item.dual_uom || '(Rs.)'}
                </Text>
              </View>
            </View>
          </View>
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
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
  },
  refundContainer: {
    flex: 4,
    alignItems: 'center',
  },
  statusContainer: {
    flex: 2,
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  periodText: {
    fontSize: 12,
    lineHeight: 15,
    color: Colors.full_white,
    fontWeight: '500',
    width: '85%',
    fontFamily: Fonts.PoppinsMedium,
  },
  refundAmount: {
    fontSize: 15,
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
    fontSize: 10,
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
    marginRight: 6,
    width: 16,
    marginTop: 2,
  },
  detailLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginBottom: 1,
    fontFamily: Fonts.PoppinsMedium,
  },
  detailValue: {
    fontSize: 13,
    color: Colors.textColor,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsRegular,
  },
  addressContainer: {
    flex: 1,
  },
  volumeSection: {
    marginTop: 0,
    marginBottom: 0,
  },
  typeContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 2,
    marginVertical: 5,
    marginHorizontal: 2,
  },
  typeLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  typeValue: {
    opacity: 0.8,
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 18,
  },
  volumeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginVertical: 10,
    marginHorizontal: 8,
  },
  volumeItem: {
    flex: 1,
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    borderWidth: 1,
  },
  targetBox: {
    borderColor: Colors.primary_shades_bg_5,
    backgroundColor: Colors.primary_shades_bg_5 + '10',
  },
  actualBox: {
    borderColor: Colors.color_medium_green,
    backgroundColor: Colors.color_green + '10',
  },
  pendingBox: {
    borderColor: Colors.color_yellow,
    backgroundColor: Colors.color_yellow + '10',
  },
  volumeValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  volumeLabel: {
    fontSize: 10,
    color: Colors.textColor,
    opacity: 0.7,
    marginTop: 4,
    fontFamily: Fonts.PoppinsMedium,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.textColor + '20',
  },
  volumeIcon: {
    marginRight: 2,
  },
});

export default BookingWiseCN85Item;
