import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';
import {SiteMaterialReqApprovalItem} from '../../../../../domain/entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';
import Icon from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';
interface InfluencerSiteMRApprovalItemProps {
  item: SiteMaterialReqApprovalItem;
  onPress?: (item: SiteMaterialReqApprovalItem) => void;
  hideNavigateIcon?: boolean;
}

const InfluencerSiteMRApprovalItem: React.FC<
  InfluencerSiteMRApprovalItemProps
> = ({item, onPress, hideNavigateIcon}) => {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={() => onPress?.(item)}>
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
                  {item.CustomerName || '-'}
                </Text>
              </View>
              {!hideNavigateIcon && (
                <View style={styles.nextIconBackground}>
                  <Ionicons
                    name="arrow-redo-outline"
                    size={18}
                    color={Colors.full_white}
                  />
                </View>
              )}
            </View>
          </LinearGradient>

          <View style={styles.contentContainer}>
            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Icon
                  name="user-large"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View style={styles.siteContainer}>
                  <Text style={styles.detailLabel}>Site Name</Text>
                  <Text style={styles.detailValue} numberOfLines={2}>
                    {item.SiteName || '-'}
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
                  name="location-dot"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Location</Text>
                  <Text style={styles.detailValue} numberOfLines={2}>
                    {item.SiteLocation || '-'}
                  </Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <Icon
                  name="building-columns"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Depot</Text>
                  <Text style={styles.detailValue} numberOfLines={2}>
                    {item.DepotCode || '-'} : {item.DepotName || '-'}
                  </Text>
                </View>
              </View>

              <View style={[styles.detailItem, styles.fullWidth]}>
                <Icon
                  name="store"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Dealer</Text>
                  <Text
                    style={[styles.detailValue, {marginRight: 4}]}
                    numberOfLines={3}>
                    {item.DealerName || '-'} ({item.DealerCode || '-'})
                  </Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <Icon
                  name="paint-roller"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Painter</Text>
                  <Text style={styles.detailValue} numberOfLines={2}>
                    {item.PainterName || '-'}
                  </Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <Icon
                  name="list-check"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Site Status</Text>
                  <Text style={styles.detailValue} numberOfLines={1}>
                    {item.SiteStatus || '-'}
                  </Text>
                </View>
              </View>

              <View style={[styles.detailItem, styles.fullWidth]}>
                <Icon
                  name="receipt"
                  size={14}
                  color={Colors.primary_shades_bg_3}
                  style={styles.detailIcon}
                />
                <View>
                  <Text style={styles.detailLabel}>Billing Through</Text>
                  <Text
                    style={[styles.detailValue, {marginRight: 4}]}
                    numberOfLines={3}>
                    {item.BillingThru || '-'}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </CustomCards>
      </View>
    </TouchableOpacity>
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
    padding: 10,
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
});

export default InfluencerSiteMRApprovalItem;
