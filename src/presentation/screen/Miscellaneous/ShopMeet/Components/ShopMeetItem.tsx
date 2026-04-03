import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { DGMeetListItem } from '../../../../../domain/entities/ShopMeet/DGMeetListResponse.entities';
import Icon from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface ShopMeetItemProps {
  item: DGMeetListItem;
  onPress: (item: DGMeetListItem) => void;
}

const ShopMeetItem: React.FC<ShopMeetItemProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.wrapper}
      onPress={() => onPress(item)}
      activeOpacity={0.7}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{ borderRadius: 8 }}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.meetIdContainer}>
              <Icon
                name="id-card"
                size={14}
                color={Colors.full_white}
                style={styles.headerIcon}
              />
              <Text style={styles.meetIdText} numberOfLines={1}>
                {item.DisplayMeetId}
              </Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.badge}>
                <Text style={styles.badgeText} numberOfLines={1}>
                  {item.MmStatus.toUpperCase()}
                </Text>
              </View>
            </View>
            <View style={styles.nextIconContainer}>
              <View
                style={styles.nextIconBackground}>
                <Ionicons
                  name="arrow-redo-outline"
                  size={18}
                  color={Colors.full_white}
                  style={styles.nextIcon}
                />
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <Icon
                name="store"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View style={styles.retailerContainer}>
                <Text style={styles.detailLabel}>Retailer</Text>
                <Text style={styles.detailValue} numberOfLines={2}>
                  {item.RetailerName || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="calendar-alt"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Meet Date</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.MeetDate || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="handshake"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Meet Type</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.MeetType || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="users"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Planned from</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.MeetFrom || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="user-tie"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Planned by</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.PlannedBy || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="warehouse"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Depot</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.DepotName || '-'}
                </Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Icon
                name="building"
                size={14}
                color={Colors.primary_shades_bg_3}
                style={styles.detailIcon}
              />
              <View>
                <Text style={styles.detailLabel}>Distributor</Text>
                <Text style={styles.detailValue} numberOfLines={1}>
                  {item.DistName || '-'}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.cnAmountSection}>
            <View style={styles.cnAmountContainer}>
              <Text style={styles.cnAmountLabel}>CN Amount:</Text>
              <Text style={styles.cnAmountValue}>
                ₹{item.MmCnAmount || '0'}
              </Text>
            </View>
          </View>
        </View>
      </CustomCards>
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
  meetIdContainer: {
    flex: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  headerIcon: {
    marginRight: 4,
  },
  meetIdText: {
    fontSize: 14,
    color: Colors.full_white,
    fontWeight: '600',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 18,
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
  retailerContainer: {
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
  cnAmountSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  cnAmountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.GreenColor + '10',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.GreenColor,
  },
  cnAmountIcon: {
    marginRight: 8,
  },
  cnAmountLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  cnAmountValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
  },
  cnDetailsSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  cnDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
    marginHorizontal: 5,
  },
  cnDetailsLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  cnDetailsValue: {
    opacity: 0.8,
    fontFamily: Fonts.RobotoRegular,
    marginLeft: 4,
  },
  executionSection: {
    marginTop: 8,
    marginBottom: 4,
  },
  executionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    paddingHorizontal: 4,
  },
  executionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textColor,
    marginRight: 8,
    fontFamily: Fonts.PoppinsMedium,
  },
  executionValue: {
    fontSize: 12,
    fontWeight: '600',
    fontFamily: Fonts.PoppinsMedium,
  },
  nextIconContainer: {
    marginLeft: 3,
    marginRight: 3,
  },
  nextIconBackground: {
    width: 25,
    height: 25,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    backgroundColor: Colors.full_white + '20',
  },
  nextIcon: {
    // marginLeft: 2,
  },
});

export default ShopMeetItem;
