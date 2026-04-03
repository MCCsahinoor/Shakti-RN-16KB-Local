import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { ICBMachineList } from '../../../../../domain/entities/Complaint/CBMachineList';
import { IComplaintOpenCallList } from '../../../../../domain/entities/Complaint/ComplaintOpenCallList';

interface ComplaintItemProps {
  item: ICBMachineList | IComplaintOpenCallList;
  type: string;
  onActionPress: () => void;
  hideButton?: boolean;
}

const ComplaintItem = ({
  item,
  type,
  onActionPress,
  hideButton = false,
}: ComplaintItemProps) => {
  const isOpenType = type === 'OPEN';
  const openCallItem = isOpenType ? (item as IComplaintOpenCallList) : null;
  const newOrCloseItem = !isOpenType ? (item as ICBMachineList) : null;

  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{ borderRadius: 8 }}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.idContainer}>
              <Icon
                name="id-card"
                size={14}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.idText}>
                {isOpenType
                  ? `Complaint Id: ${openCallItem?.ComplaintId}`
                  : `Booking Id: ${newOrCloseItem?.bk_booking_id}`}
              </Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {(item.amc_status || '-').toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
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
            <View style={[styles.detailItem, styles.fullWidth]}>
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

            {isOpenType && openCallItem && (
              <>
                <View style={styles.detailItem}>
                  <Icon
                    name="exclamation-circle"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Defect In</Text>
                    <Text style={styles.detailValue}>
                      {openCallItem.cmp_defect_in || '-'}
                    </Text>
                  </View>
                </View>
                <View style={[styles.detailItem, styles.fullWidth]}>
                  <Icon
                    name="tools"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Defect Type</Text>
                    <Text style={styles.detailValue}>
                      {openCallItem.cmp_defect_type_txt || '-'}
                    </Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Icon
                    name="clock"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Complaint On</Text>
                    <Text style={styles.detailValue}>
                      {`${openCallItem.cmp_complaint_date} - ${openCallItem.cmp_complaint_time}` ||
                        '-'}
                    </Text>
                  </View>
                </View>
              </>
            )}

            {!isOpenType && newOrCloseItem && (
              <>
                <View style={styles.detailItem}>
                  <Icon
                    name="user"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Contact Person</Text>
                    <Text style={styles.detailValue}>
                      {newOrCloseItem.bk_contact_person || '-'}
                    </Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Icon
                    name="phone"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Contact Phone</Text>
                    <Text style={styles.detailValue}>
                      {newOrCloseItem.bk_contact_nos || '-'}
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
                      {newOrCloseItem.bk_installed_on || '-'}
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
                      {newOrCloseItem.bk_instln_location || '-'}
                    </Text>
                  </View>
                </View>
              </>
            )}
          </View>

          {(!hideButton) && (
            <View style={styles.actionButtonsContainer}>
              <View style={styles.buttonWrapper}>
                <View style={styles.buttonContainer}>
                  <CustomButtons
                    title={
                      (type === 'NEW' && item.amc_status.toUpperCase() === "AMC")
                        ? 'ADD NEW'
                        : type === 'OPEN'
                          ? 'TRACK'
                          : type === 'CLOSED'
                            ? 'DETAILS'
                            : ""
                    }
                    onPress={onActionPress}
                    isAPICall={false}
                    disabled={type === 'NEW' && item.amc_status.toUpperCase() === "NON AMC"}
                    radius={6}
                    fontSize={12}
                    paddingVertical={8}
                    paddingHorizontal={12}
                    type="Raised"
                    bgColor={Colors.primary_shades_bg_3}
                    fontFamily={Fonts.PoppinsMedium}
                  />
                </View>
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
    shadowOffset: { width: 0, height: 2 },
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
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 4,
  },
  idText: {
    fontSize: 12,
    color: Colors.full_white,
    fontWeight: '500',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 12,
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
  },
  detailValue: {
    fontSize: 12,
    color: Colors.textColor,
    opacity: 0.8,
  },
  addressContainer: {
    flex: 1,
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
});

export default ComplaintItem;
