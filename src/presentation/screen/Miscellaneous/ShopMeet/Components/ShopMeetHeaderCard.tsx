import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';
import { PrimaryInfoItem } from '../../../../../domain/entities/ShopMeet/PrimaryInfo.entities';

interface ShopMeetHeaderCardProps {
  primaryInfo: PrimaryInfoItem | null;
}

const ShopMeetHeaderCard: React.FC<ShopMeetHeaderCardProps> = ({
  primaryInfo,
}) => {
  return (
    <View style={{ marginBottom: 8 }}>
      <CustomCards>
        {/* Premium Header with Gradient */}
        <LinearGradient
          style={styles.premiumHeaderGradient}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.premiumHeaderContent}>
            <View style={styles.premiumMeetIdSection}>
              <View style={styles.iconContainer}>
                <Icon name="id-card" size={12} color={Colors.full_white} />
              </View>
              <View style={styles.meetIdTextContainer}>
                <Text style={styles.meetIdLabel}>Meet ID</Text>
                <Text style={styles.meetIdValue} numberOfLines={1}>
                  {primaryInfo?.DisplayMeetId || '-'}
                </Text>
              </View>
            </View>
            {!!primaryInfo?.MmStatus && (
              <View style={styles.premiumStatusContainer}>
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumBadgeText} numberOfLines={1}>
                    {primaryInfo?.MmStatus?.toString()?.toUpperCase()}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </LinearGradient>

        {/* Content Section */}
        <View style={styles.premiumContentSection}>
          {/* Date and Type Row */}
          <View style={styles.premiumDateTypeRow}>
            <View style={styles.premiumDateContainer}>
              <View style={styles.dateIconContainer}>
                <Icon
                  name="calendar-alt"
                  color={Colors.primary_shades_bg_5}
                  size={12}
                />
              </View>
              <View>
                <Text style={styles.dateLabel}>Meeting Date</Text>
                <Text style={styles.dateValue}>
                  {primaryInfo?.MeetDate1 || primaryInfo?.MeetDate || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.meetTypeContainer}>
              <Text style={styles.meetTypeLabel}>Type</Text>
              <Text style={styles.meetTypeValue}>
                {primaryInfo?.MeetType || '-'}
              </Text>
            </View>
          </View>

          {/* Details Grid */}
          <View style={styles.detailsGrid}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Depot</Text>
                <Text style={styles.detailValue}>
                  {primaryInfo?.Depot || '-'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Dealer</Text>
                <Text style={styles.detailValue}>
                  {primaryInfo?.RetailerName || '-'}
                </Text>
                <Text style={styles.detailSubValue}>
                  Code: {primaryInfo?.RetailerCode || '-'}
                </Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>Planned By</Text>
                <Text style={styles.detailValue}>
                  {primaryInfo?.PlannedBy || '-'}
                </Text>
              </View>
            </View>
          </View>

          {/* Premium Stats Cards */}
          <View style={styles.premiumStatsContainer}>
            <View style={styles.premiumStatCard}>
              <View style={styles.statIconContainer}>
                <Icon
                  name="users"
                  size={12}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={styles.statContent}>
                <Text style={styles.premiumStatValue}>
                  {primaryInfo?.MmNoOfAttendees || '0'}
                </Text>
                <Text style={styles.premiumStatLabel}>Attendees</Text>
              </View>
            </View>

            <View style={styles.premiumStatCard}>
              <View style={styles.statIconContainer}>
                <Icon
                  name="rupee-sign"
                  size={12}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={styles.statContent}>
                <Text style={styles.premiumStatValue}>
                  ₹{primaryInfo?.PerHeadCost || '0'}
                </Text>
                <Text style={styles.premiumStatLabel}>Per Head Cost</Text>
              </View>
            </View>

            <View style={styles.premiumStatCard}>
              <View style={styles.statIconContainer}>
                <Icon
                  name="chart-line"
                  size={12}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={styles.statContent}>
                <Text style={styles.premiumStatValue}>
                  ₹{primaryInfo?.MmBudgetExpense || '0'}
                </Text>
                <Text style={styles.premiumStatLabel}>Total Expense</Text>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  premiumHeaderGradient: {
    borderRadius: 8,
  },
  premiumHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  premiumMeetIdSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 6,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  meetIdTextContainer: {
    flex: 1,
  },
  meetIdLabel: {
    fontSize: 10,
    color: Colors.full_white + 'CC',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 1,
  },
  meetIdValue: {
    fontSize: 14,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    lineHeight: 16,
  },
  premiumStatusContainer: {
    alignItems: 'flex-end',
  },
  premiumBadge: {
    backgroundColor: Colors.full_white + '15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.full_white + '30',
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumBadgeText: {
    color: Colors.full_white,
    fontSize: 10,
    fontFamily: Fonts.PoppinsBold,
    letterSpacing: 0.3,
    lineHeight: 16,
  },
  premiumContentSection: {
    padding: 8,
  },
  premiumDateTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.color_light_gray + '50',
  },
  premiumDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateIconContainer: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderRadius: 5,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  dateLabel: {
    fontSize: 10,
    color: Colors.textColor + 'AA',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 1,
  },
  dateValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsBold,
  },
  meetTypeContainer: {
    alignItems: 'flex-end',
  },
  meetTypeLabel: {
    fontSize: 10,
    color: Colors.textColor + 'AA',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 1,
  },
  meetTypeValue: {
    fontSize: 12,
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsBold,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  detailsGrid: {
    marginBottom: 8,
  },
  detailRow: {
    marginBottom: 6,
  },
  detailItem: {
    backgroundColor: Colors.primary_tints_bg_10,
    borderRadius: 6,
    padding: 6,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_5,
  },
  detailLabel: {
    fontSize: 10,
    color: Colors.textColor + 'AA',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  detailValue: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsBold,
    lineHeight: 15,
  },
  detailSubValue: {
    fontSize: 11,
    color: Colors.textColor + 'BB',
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 1,
  },
  premiumStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },
  premiumStatCard: {
    flex: 1,
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 6,
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '20',
  },
  statIconContainer: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderRadius: 6,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  statContent: {
    alignItems: 'center',
  },
  premiumStatValue: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    marginBottom: 1,
  },
  premiumStatLabel: {
    fontSize: 9,
    color: Colors.textColor + 'AA',
    fontFamily: Fonts.PoppinsMedium,
    textAlign: 'center',
    lineHeight: 11,
  },
});

export default ShopMeetHeaderCard;
