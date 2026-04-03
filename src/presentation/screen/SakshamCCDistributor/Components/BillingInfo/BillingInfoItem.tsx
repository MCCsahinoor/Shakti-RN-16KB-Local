import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome6';
import { Colors, Fonts } from '../../../../theme/theme';
import { BillingInfoRetailerItem } from '../../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';

interface BillingInfoItemProps {
  item: BillingInfoRetailerItem;
  onPress: (item: BillingInfoRetailerItem) => void;
}

const BillingInfoItem = ({ item, onPress }: BillingInfoItemProps) => {
  return (
    <TouchableOpacity
      style={styles.retailerItem}
      onPress={() => onPress(item)}
      activeOpacity={0.8}>
      <CustomCards>
        <View style={styles.cardContent}>
          {/* Header Section */}
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.cardHeaderGradient}>
            <View style={styles.headerContainer}>
              <View style={styles.dealerContainer}>
                <View style={styles.businessIconContainer}>
                  <View
                    style={styles.businessIconBackground}>
                    <FontAwesome
                      name="store"
                      size={14}
                      color={Colors.full_white}
                    />
                  </View>
                </View>
                <Text style={styles.dealerName}>{item.DealerName}</Text>
              </View>
              <View style={styles.statusContainer}>
                <View style={styles.statusBadgeContainer}>
                  {item.BillingInfoYN === 'Y' ? (
                    <View style={styles.statusBadge}>
                      <Ionicons
                        name="checkmark-circle"
                        size={15}
                        color={Colors.GreenColor}
                      />
                    </View>
                  ) : (
                    <View style={[styles.statusBadge, styles.inactiveBadge]}>
                      <Ionicons
                        name="close-circle"
                        size={15}
                        color={Colors.RedColor}
                      />
                    </View>
                  )}
                </View>
                <Text style={styles.statusLabel}>Billing Info</Text>
              </View>
              <View style={styles.nextIconContainer}>
                <View
                  style={styles.nextIconBackground}>
                  <Ionicons
                    name="arrow-redo-outline"
                    size={18}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* Details Section */}
          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <View style={styles.detailIconContainer}>
                  <Ionicons
                    name="card-outline"
                    size={14}
                    color={Colors.primary_shades_bg_5}
                  />
                </View>
                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>Dealer Code</Text>
                  <Text style={styles.detailValue}>{item.DealerCode}</Text>
                </View>
              </View>
              <View style={styles.detailItem}>
                <View style={styles.detailIconContainer}>
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color={Colors.primary_shades_bg_5}
                  />
                </View>
                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>Depot Code</Text>
                  <Text style={styles.detailValue}>{item.DepotCode}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  retailerItem: {
    marginBottom: 12,
    borderRadius: 8,
  },
  cardContent: {
    padding: 0,
  },
  cardHeaderGradient: {
    borderRadius: 8,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  dealerContainer: {
    flex: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  businessIconContainer: {
    marginRight: 4,
  },
  businessIconBackground: {
    width: 30,
    height: 30,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '20',
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  dealerName: {
    fontSize: 12,
    lineHeight: 15,
    color: Colors.full_white,
    width: '90%',
    fontFamily: Fonts.PoppinsMedium,
    flexWrap: 'wrap',
  },
  statusContainer: {
    flex: 2,
    alignItems: 'center',
  },
  statusBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.GreenColor + '50',
    backgroundColor: Colors.full_white,
  },
  statusBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveBadge: {
    borderColor: Colors.RedColor + '50',
  },
  statusLabel: {
    fontSize: 10,
    color: Colors.full_white,
    opacity: 0.8,
    fontFamily: Fonts.PoppinsMedium,
    marginTop: 4,
  },
  nextIconContainer: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    position: 'relative',
    zIndex: 1,
  },
  nextIconBackground: {
    width: 30,
    height: 30,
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
  detailsSection: {
    padding: 12,
  },
  detailRow: {
    flexDirection: 'row',
  },
  detailItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  detailIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 10,
    fontFamily: Fonts.RobotoMedium,
    color: Colors.color_dark_gray,
    marginBottom: 1,
  },
  detailValue: {
    fontSize: 12,
    fontFamily: Fonts.RobotoBold,
    color: Colors.color_black,
  },
});

export default BillingInfoItem;
