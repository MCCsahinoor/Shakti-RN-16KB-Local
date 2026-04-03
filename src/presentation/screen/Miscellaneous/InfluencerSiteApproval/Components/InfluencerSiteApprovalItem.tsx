import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {InfluencerSiteApprovalItem as InfluencerSiteApprovalItemEntity} from '../../../../../domain/entities/InfluencerSiteApproval/InfluencerSiteApprovalResponse.entities';
import Icon from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import CustomButton from '../../../../components/AllInputs/CustomButtons';

interface InfluencerSiteApprovalItemProps {
  item: InfluencerSiteApprovalItemEntity;
  onApproveReject?: (
    item: InfluencerSiteApprovalItemEntity,
    status: string,
  ) => void;
}

const InfluencerSiteApprovalItem: React.FC<InfluencerSiteApprovalItemProps> = ({
  item,
  onApproveReject,
}) => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.siteIdContainer}>
              <View style={styles.nextIconBackground}>
                <Icon name="store" size={14} color={Colors.full_white} />
              </View>
              <Text style={styles.siteIdText} numberOfLines={1}>
                {item.SiteName || '-'}
              </Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {item.DlrAprvStatus === 'A'
                    ? 'APPROVED'
                    : item.DlrAprvStatus === 'R'
                    ? 'REJECTED'
                    : 'PENDING'}
                </Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="user-large"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View style={styles.siteContainer}>
                <Text style={styles.detailLabel}>Painter</Text>
                <Text style={styles.detailValue} numberOfLines={2}>
                  {item.PainterName || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="location-dot"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.SiteLocation || '-'}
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
                <Text style={styles.detailLabel}>Phone</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.CustomerPhone || '-'}
                </Text>
              </View>
            </View>

            <View style={styles.detailItem}>
              <Icon
                name="calendar-days"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Completed Date</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.CompletedDate || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="indian-rupee-sign"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Completed Value</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.CompletedValue || '-'}
                </Text>
              </View>
            </View>
          </View>
        </View>
        {item.DlrAprvStatus === 'P' && (
          <View style={styles.buttonContainer}>
            <View style={styles.buttonWrapper}>
              <CustomButton
                title="Reject"
                onPress={() => onApproveReject?.(item, 'R')}
                isAPICall={false}
                disabled={false}
                radius={8}
                fontSize={14}
                paddingVertical={8}
                paddingHorizontal={20}
                type="Raised"
                bgColor={Colors.RedColor}
              />
            </View>
            <View style={styles.buttonWrapper}>
              <CustomButton
                title="Approve"
                onPress={() => onApproveReject?.(item, 'A')}
                isAPICall={false}
                disabled={false}
                radius={8}
                fontSize={14}
                paddingVertical={8}
                paddingHorizontal={20}
                type="Raised"
                bgColor={Colors.GreenColor}
              />
            </View>
          </View>
        )}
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
  siteIdContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },

  siteIdText: {
    fontSize: 14,
    color: Colors.full_white,
    fontWeight: '600',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
    marginLeft: 4,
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
  siteContainer: {
    flex: 1,
  },
  detailIcon: {
    marginRight: 8,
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
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 8,
  },
  approvalSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  approvalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_5 + '10',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5,
  },
  approvalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  approvalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: Fonts.PoppinsMedium,
  },
  approvedText: {
    color: Colors.GreenColor,
  },
  rejectedText: {
    color: Colors.RedColor,
  },
  pendingText: {
    color: Colors.color_amber,
  },
  nextIconContainer: {
    marginLeft: 3,
    marginRight: 3,
  },
  nextIconBackground: {
    width: 30,
    height: 30,
    borderRadius: 100,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  buttonWrapper: {
    flex: 1,
  },
});

export default InfluencerSiteApprovalItem;
