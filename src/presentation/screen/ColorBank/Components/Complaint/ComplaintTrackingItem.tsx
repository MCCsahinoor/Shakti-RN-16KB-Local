import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { maskMobileNumber } from '../../../../utils/maskedMobile';

interface ComplaintTrackingItemProps {
  complaintDetails: any;
  engineerDetails: any[];
  visitDetails: any[];
  onCallPress: (phoneNumber: string) => void;
}

const ComplaintTrackingItem = ({
  complaintDetails,
  engineerDetails,
  visitDetails,
  onCallPress,
}: ComplaintTrackingItemProps) => {
  return (
    <View style={styles.wrapper}>
      {/* Complaint Details Card */}
      <CustomCards>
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
                Complaint Id: {complaintDetails.ComplaintId}
              </Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {(complaintDetails.amc_status || '-').toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Icon
                name="bookmark"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Booking Id</Text>
                <Text style={styles.detailValue}>
                  {complaintDetails.cmp_booking_id || '-'}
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
              <View>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>
                  {complaintDetails.cmp_instl_location || '-'}
                </Text>
              </View>
            </View>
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
                  {complaintDetails.cmp_defect_in || '-'}
                </Text>
              </View>
            </View>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="tools"
                size={12}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Defect Type</Text>
                <Text style={styles.detailValue}>
                  {complaintDetails.cmp_defect_type_txt || '-'}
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
                <Text style={styles.detailLabel}>Complained On</Text>
                <Text style={styles.detailValue}>
                  {complaintDetails.cmp_complaint_date || '-'}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>

      {/* Tracking Section */}
      <View style={styles.trackingSection}>
        <View style={styles.trackingHeader}>
          <View style={styles.trackingHeaderContent}>
            <Icon
              name="route"
              size={14}
              color={Colors.primary_shades_bg_3}
              style={styles.headerIcon}
            />
            <Text style={styles.trackingTitle}>Tracking</Text>
          </View>
        </View>
        <View style={styles.trackingContainer}>
          {engineerDetails.map((engineer, index) => (
            <CustomCards key={`engineer-${index}`}>
              <LinearGradient
                style={styles.trackerHeader}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <View style={styles.trackerHeaderContent}>
                  <Icon
                    name="user-tie"
                    size={14}
                    color={Colors.full_white}
                    style={styles.headerIcon}
                  />
                  <Text style={styles.trackerTitle}>Engineer Sent</Text>
                </View>
              </LinearGradient>
              <View style={styles.trackerContent}>
                <View style={styles.detailItem}>
                  <Icon
                    name="user"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Engineer Name</Text>
                    <Text style={styles.detailValue}>
                      {engineer.usp_first_name}{' '}
                      <Text style={styles.designation}>
                        ({engineer.usp_desig})
                      </Text>
                    </Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Icon
                    name="phone"
                    size={14}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Contact</Text>
                    <Text
                      style={[styles.detailValue, styles.phoneNumber]}
                      onPress={() => onCallPress(engineer.usp_mobile)}>
                      {maskMobileNumber(engineer.usp_mobile)}
                    </Text>
                  </View>
                </View>
              </View>
            </CustomCards>
          ))}

          {visitDetails.map((visit, index) => (
            <CustomCards key={`visit-${index}`}>
              <LinearGradient
                style={styles.trackerHeader}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}>
                <View style={styles.trackerHeaderContent}>
                  <Icon
                    name="calendar-check"
                    size={14}
                    color={Colors.full_white}
                    style={styles.headerIcon}
                  />
                  <Text style={styles.trackerTitle}>
                    Visited on {visit.visitDate}
                  </Text>
                </View>
              </LinearGradient>
              <View style={styles.trackerContent}>
                <View style={styles.detailItem}>
                  <Icon
                    name="sign-in-alt"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>In Time</Text>
                    <Text style={styles.detailValue}>{visit.visitInTime}</Text>
                  </View>
                </View>
                <View style={styles.detailItem}>
                  <Icon
                    name="sign-out-alt"
                    size={12}
                    color={Colors.primary_shades_bg_3}
                    style={styles.detailIcon}
                  />
                  <View>
                    <Text style={styles.detailLabel}>Out Time</Text>
                    <Text style={styles.detailValue}>{visit.visitOutTime}</Text>
                  </View>
                </View>
              </View>
            </CustomCards>
          ))}
        </View>
      </View>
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
    paddingHorizontal: 8,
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
    flex: 1,
    flexWrap: 'wrap',
    fontFamily: Fonts.PoppinsMedium,
  },
  designation: {
    color: Colors.textColor,
    opacity: 0.7,
    fontFamily: Fonts.PoppinsMedium,
  },
  phoneNumber: {
    color: Colors.primary_shades_bg_4,
    fontFamily: Fonts.PoppinsMedium,
  },
  trackingSection: {
    marginTop: 16,
  },
  trackingHeader: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_3,
    borderRightColor: Colors.primary_shades_bg_3,
  },
  trackingHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  trackingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary_shades_bg_3,
    fontFamily: Fonts.PoppinsSemiBold,
    marginLeft: 4,
  },
  trackingContainer: {
    gap: 12,
  },
  trackerCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  trackerHeader: {
    borderRadius: 8,
  },
  trackerHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  trackerContent: {
    padding: 8,
  },
  trackerTitle: {
    fontSize: 14,
    color: Colors.full_white,
    fontWeight: '500',
    fontFamily: Fonts.PoppinsMedium,
    marginLeft: 4,
  },
});

export default ComplaintTrackingItem;
