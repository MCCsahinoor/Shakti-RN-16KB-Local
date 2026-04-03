import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import CustomButtons from '../../../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../../../theme/theme';
import { CCDistMappingListItem } from '../../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';

interface MappingListCardProps {
  item: CCDistMappingListItem;
  onPress: (sd_id: string, item: CCDistMappingListItem) => void;
  onAppAccess: (sd_id: string) => void;
  onResendCred: (sd_id: string) => void;
  onActivate: (sd_id: string, status: string) => void;
}

const MappingListCard: React.FC<MappingListCardProps> = ({
  item,
  onPress,
  onAppAccess,
  onResendCred,
  onActivate,
}) => {
  const handleAppAccess = () => {
    onAppAccess(item.sd_id);
  };

  const handleResendCred = () => {
    onResendCred(item.sd_id);
  };

  const handleActivate = (status: string) => {
    onActivate(item.sd_id, status);
  };

  return (
    <TouchableOpacity
      style={styles.mappingCard}
      onPress={() => onPress(item.sd_id, item)}>
      <CustomCards>
        <LinearGradient
          style={[
            styles.cardHeader,
            item.active === 'N' ? styles.deactiveColor : styles.activeColor,
          ]}
          colors={
            item.active === 'N'
              ? [Colors.color_gray, Colors.color_dark_gray]
              : [Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]
          }>
          <View style={styles.headerContent}>
            <View style={styles.dealerInfo}>
              <FontAwesome6
                name="store"
                size={16}
                color={Colors.full_white}
                style={styles.storeIcon}
              />
              <Text style={styles.dealerName}>{item.sd_name}</Text>
            </View>
            <TouchableOpacity
              style={styles.nextPageButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              onPress={() => onPress(item.sd_id, item)}>
              <View style={styles.nextIconBackground}>
                <Ionicons
                  name="arrow-redo-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </View>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        <View style={styles.cardBody}>
          <View style={styles.infoContainer}>
            <View style={styles.infoItem}>
              <View style={styles.infoIconContainer}>
                <Ionicons
                  name="location-outline"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Address</Text>
                <Text style={styles.infoValue} numberOfLines={2}>
                  {item.sd_address1}
                </Text>
              </View>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoItem}>
              <View style={styles.infoIconContainer}>
                <Ionicons
                  name="call-outline"
                  size={16}
                  color={Colors.primary_shades_bg_5}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Contact No</Text>
                <Text style={styles.infoValue}>{item.sd_contact_no}</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonRow}>
              {item.sd_app_access_yn !== 'Y' && (
                <View style={styles.buttonWrapper}>
                  <CustomButtons
                    title="App Access"
                    onPress={handleAppAccess}
                    isAPICall={false}
                    disabled={false}
                    radius={20}
                    fontSize={10}
                    paddingVertical={8}
                    paddingHorizontal={16}
                    type="Raised"
                    bgColor={Colors.GreenColor}
                    fontFamily={Fonts.PoppinsMedium}
                  />
                </View>
              )}
              {item.sd_app_access_yn === 'Y' && (
                <View style={styles.buttonWrapper}>
                  <CustomButtons
                    title="Resend Credentials"
                    onPress={handleResendCred}
                    isAPICall={false}
                    disabled={false}
                    radius={20}
                    fontSize={10}
                    paddingVertical={8}
                    paddingHorizontal={16}
                    type="Raised"
                    bgColor={Colors.primary_shades_bg_5}
                    fontFamily={Fonts.PoppinsMedium}
                  />
                </View>
              )}
              {item.active !== 'Y' && (
                <View style={styles.buttonWrapper}>
                  <CustomButtons
                    title="Activate"
                    onPress={() => handleActivate('Y')}
                    isAPICall={false}
                    disabled={false}
                    radius={20}
                    fontSize={10}
                    paddingVertical={8}
                    paddingHorizontal={16}
                    type="Raised"
                    bgColor={Colors.GreenColor}
                    fontFamily={Fonts.PoppinsMedium}
                  />
                </View>
              )}
              {item.active === 'Y' && (
                <View style={styles.buttonWrapper}>
                  <CustomButtons
                    title="Deactivate"
                    onPress={() => handleActivate('N')}
                    isAPICall={false}
                    disabled={false}
                    radius={20}
                    fontSize={10}
                    paddingVertical={8}
                    paddingHorizontal={16}
                    type="Raised"
                    bgColor={Colors.RedColor}
                    fontFamily={Fonts.PoppinsMedium}
                  />
                </View>
              )}
            </View>
          </View>
        </View>
      </CustomCards>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  mappingCard: {
    marginHorizontal: 10,
    marginVertical: 6,
  },
  cardHeader: {
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  dealerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  storeIcon: {
    marginRight: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dealerName: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
    lineHeight: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appAccessButton: {
    backgroundColor: Colors.GreenColor,
  },
  resendButton: {
    backgroundColor: Colors.primary_shades_bg_5,
  },
  activateButton: {
    backgroundColor: Colors.GreenColor,
  },
  deactivateButton: {
    backgroundColor: Colors.RedColor,
  },
  buttonText: {
    color: Colors.full_white,
    fontSize: 8,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '600',
  },
  nextPageButton: {
    marginLeft: 8,
  },
  nextIconBackground: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardBody: {
    padding: 16,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  infoIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 9,
    color: Colors.textColor + '80',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    height: 14,
    lineHeight: 14,
  },
  infoValue: {
    fontSize: 11,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsRegular,
    lineHeight: 16,
  },
  infoDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.primary_shades_bg_5 + '20',
    marginHorizontal: 16,
  },
  actionButtonsContainer: {
    marginTop: 12,
    paddingTop: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  buttonWrapper: {
    flex: 1,
    minWidth: '48%',
    marginBottom: 8,
  },
  activeColor: {
    backgroundColor: Colors.primary_shades_bg_5,
  },
  deactiveColor: {
    backgroundColor: Colors.color_gray,
  },
});

export default MappingListCard;
