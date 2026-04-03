import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';

const SakshamOrderDashboardLvl3Card = ({
  invoiceKey,
  invoiceData,
  onPress,
}: {
  invoiceKey: string;
  invoiceData: any[];
  onPress?: (invoiceKey: string, invoiceData: any[]) => void;
}) => (
  <View style={styles.wrapper}>
    <CustomCards style={styles.cardBox}>
      <TouchableOpacity
        activeOpacity={onPress ? 0.85 : 1}
        style={styles.touchableCard}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.gradientHeader}>
          <View style={styles.gradientHeaderContent}>
            <FontAwesome5
              name="receipt"
              size={16}
              color={Colors.full_white}
              style={styles.storeIcon}
            />
            <Text style={styles.dealerName}>{invoiceKey}</Text>
            <TouchableOpacity
              onPress={() => onPress && onPress(invoiceKey, invoiceData)}
              style={styles.nextPageButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <View style={styles.nextIconBackground}>
                <IonIcon
                  name="arrow-redo-outline"
                  size={20}
                  color={Colors.full_white}
                />
              </View>
            </TouchableOpacity>
          </View>
        </LinearGradient>
        <View style={styles.premiumCardContent}>
          {invoiceData.map((invc, index) => (
            <View key={index} style={styles.gridRow}>
              <View style={styles.gridCol}>
                <View style={[styles.valueBox, styles.totalBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="calendar-alt"
                      size={14}
                      color={Colors.primary_shades_bg_5}
                      style={styles.rupeeIcon}
                    />
                    <Text
                      style={[
                        styles.value,
                        { color: Colors.primary_shades_bg_5 },
                      ]}>
                      {' '}
                      {invc.InvDate || 'N/A'}{' '}
                    </Text>
                  </View>
                  <Text style={styles.label}>Invoice Date</Text>
                </View>
              </View>
              <View style={styles.gridCol}>
                <View style={[styles.valueBox, styles.invoiceBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="rupee-sign"
                      size={14}
                      color={Colors.GreenColor}
                      style={styles.rupeeIcon}
                    />
                    <Text style={[styles.value, { color: Colors.GreenColor }]}>
                      {' '}
                      {invc.InvVal || 'N/A'}{' '}
                    </Text>
                  </View>
                  <Text style={styles.label}>Total Value</Text>
                </View>
              </View>
              <View style={styles.gridCol}>
                <View style={[styles.valueBox, styles.selfBox]}>
                  <View style={styles.valueRow}>
                    <FontAwesome5
                      name="rupee-sign"
                      size={14}
                      color={Colors.color_purple}
                      style={styles.rupeeIcon}
                    />
                    <Text style={[styles.value, { color: Colors.color_purple }]}>
                      {' '}
                      {invc.TotInv || 'N/A'}{' '}
                    </Text>
                  </View>
                  <Text style={styles.label}>Self Serviced</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  cardBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.color_gray,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    marginBottom: 4,
  },
  touchableCard: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  gradientHeader: {
    borderRadius: 8,
  },
  gradientHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  storeIcon: {
    marginRight: 6,
  },
  dealerName: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    flex: 1,
  },
  premiumCardContent: {
    borderRadius: 10,
    backgroundColor: 'transparent',
    paddingVertical: 8,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  gridCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.9,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginHorizontal: 2,
    paddingVertical: 8,
    paddingHorizontal: 2,
    shadowColor: Colors.color_gray,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: Colors.full_white,
  },
  totalBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  invoiceBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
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
    marginRight: 1,
    marginTop: 1,
  },
  value: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.primary_shades_bg_5,
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 0,
  },
  label: {
    fontSize: 8,
    color: Colors.textColor,
    opacity: 0.9,
    marginTop: 2,
    textAlign: 'center',
    fontFamily: Fonts.PoppinsRegular,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  nextPageButton: {
    marginLeft: 8,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextIconBackground: {
    backgroundColor: '#ffffff20',
    borderRadius: 20,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default SakshamOrderDashboardLvl3Card;
