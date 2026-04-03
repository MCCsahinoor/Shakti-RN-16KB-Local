import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { DistPendingRtlrDetails } from '../../../../../domain/entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import LinearGradient from 'react-native-linear-gradient';

const SakshamOrderApprovalCard = ({
  item,
  onPress,
  showNavigateIcon = true,
}: {
  item: DistPendingRtlrDetails;
  onPress?: (item: DistPendingRtlrDetails) => void;
  showNavigateIcon?: boolean;
}) => (
  <View style={styles.wrapper}>
    <CustomCards>
      <TouchableOpacity activeOpacity={0.85} style={styles.touchableCard}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.gradientHeader}>
          <View style={styles.gradientHeaderContent}>
            <FontAwesome5
              name="store"
              size={15}
              color="#fff"
              style={styles.storeIcon}
            />
            <Text style={styles.dealerName}>{item.DealerName}</Text>
            {showNavigateIcon && (
              <TouchableOpacity
                style={styles.nextPageButton}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                onPress={() => onPress && onPress(item)}>
                <View style={styles.nextIconBackground}>
                  <IonIcon
                    name="arrow-redo-outline"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>
        <View style={styles.premiumCardContent}>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.ordersBox]}>
                <Text
                  style={[styles.value, { color: Colors.primary_shades_bg_5 }]}>
                  {item.TotOrder}
                </Text>
                <Text style={styles.label}>No of Orders</Text>
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.creditBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.GreenColor}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, { color: Colors.GreenColor }]}>
                    {formatIndianCurrency(item.Cr)}
                  </Text>
                </View>
                <Text style={styles.label}>Credit Limit</Text>
              </View>
            </View>
          </View>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.outstandingBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.color_yellow}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, { color: Colors.color_yellow }]}>
                    {formatIndianCurrency(item.Os)}
                  </Text>
                </View>
                <Text style={styles.label}>Outstanding</Text>
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.orderValueBox]}>
                <View style={styles.valueRow}>
                  <FontAwesome5
                    name="rupee-sign"
                    size={13}
                    color={Colors.color_purple}
                    style={styles.rupeeIcon}
                  />
                  <Text style={[styles.value, { color: Colors.color_purple }]}>
                    {formatIndianCurrency(item.OrderVal)}
                  </Text>
                </View>
                <Text style={styles.label}>Total Order Value</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </CustomCards>
  </View>
);

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  touchableCard: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  gradientHeader: {
    borderRadius: 8,
  },
  gradientHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    minHeight: 32,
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
    paddingVertical: 6,
    paddingHorizontal: 6,
    minHeight: 80,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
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
    borderRadius: 8,
    marginHorizontal: 2,
    paddingVertical: 4,
    paddingHorizontal: 1,
    shadowColor: Colors.color_gray,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 1,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  ordersBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  creditBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  outstandingBox: {
    backgroundColor: Colors.color_yellow + '15',
    borderColor: Colors.color_yellow,
  },
  orderValueBox: {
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
    fontSize: 13,
    fontWeight: '700',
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

export default SakshamOrderApprovalCard;
