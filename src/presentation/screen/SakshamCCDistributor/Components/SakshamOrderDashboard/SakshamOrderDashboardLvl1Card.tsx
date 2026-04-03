import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../../theme/theme';
import {formatIndianCurrency} from '../../../../utils/formatIndianCurrency';
import {OrderEntryDashboardModel} from '../../../../../domain/entities/SakshamCCDistributor/OrderEntryDashboardModel.entities';

const SakshamOrderDashboardLvl1Card = ({
  item,
  onPress,
}: {
  item: OrderEntryDashboardModel;
  onPress: (item: OrderEntryDashboardModel) => void;
}) => (
  <View style={styles.wrapper}>
    <CustomCards style={styles.cardBox}>
      <TouchableOpacity
        onPress={() => onPress(item)}
        activeOpacity={0.85}
        style={styles.touchableCard}>
        <View style={styles.premiumCardContent}>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.totalBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.primary_shades_bg_5}
                    style={styles.rupeeIcon}
                  />
                  <Text
                    style={[styles.value, {color: Colors.primary_shades_bg_5}]}>
                    {' '}
                    {formatIndianCurrency(item.InvVal)}{' '}
                  </Text>
                </View>
                <Text style={styles.label}>Total Value</Text>
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.invoiceBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.GreenColor}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, {color: Colors.GreenColor}]}>
                    {' '}
                    {formatIndianCurrency(item.DistInvVal)}{' '}
                  </Text>
                </View>
                <Text style={styles.label}>No Of Invoice</Text>
              </View>
            </View>
          </View>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.bergerBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.color_yellow}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, {color: Colors.color_yellow}]}>
                    {' '}
                    {formatIndianCurrency(item.BergerInvVal)}{' '}
                  </Text>
                </View>
                <Text style={styles.label}>Serviced From Berger</Text>
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.selfBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.color_purple}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, {color: Colors.color_purple}]}>
                    {' '}
                    {formatIndianCurrency(item.TotInv)}{' '}
                  </Text>
                </View>
                <Text style={styles.label}>Self Serviced</Text>
              </View>
            </View>
          </View>
          <View style={styles.arrowIconContainer} pointerEvents="none">
            <View style={styles.arrowIconBackground}>
              <IonIcon
                name="arrow-forward-circle"
                size={32}
                color={Colors.primary_shades_bg_5}
                style={styles.arrowIcon}
              />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  cardBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 8,
  },
  touchableCard: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  premiumCardContent: {
    borderRadius: 12,
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 8,
    minHeight: 120,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  gridCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginHorizontal: 3,
    paddingVertical: 8,
    paddingHorizontal: 2,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.03,
    shadowRadius: 2,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  totalBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  invoiceBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  bergerBox: {
    backgroundColor: Colors.color_yellow + '15',
    borderColor: Colors.color_yellow,
  },
  selfBox: {
    backgroundColor: Colors.color_purple + '15',
    borderColor: Colors.color_purple,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  rupeeIcon: {
    marginRight: 2,
    marginTop: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 0,
  },
  label: {
    fontSize: 9,
    color: Colors.textColor,
    opacity: 0.9,
    marginTop: 4,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  arrowIconContainer: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    zIndex: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  arrowIconBackground: {
    backgroundColor: Colors.full_white,
    borderRadius: 18,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIcon: {},
});

export default SakshamOrderDashboardLvl1Card;
