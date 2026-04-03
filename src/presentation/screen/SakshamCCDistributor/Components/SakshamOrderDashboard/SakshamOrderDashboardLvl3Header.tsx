import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';

const SakshamOrderDashboardLvl3Header = ({
  retailerList,
  fromDate,
  toDate,
}: {
  retailerList: any[];
  fromDate: string;
  toDate: string;
}) => (
  <CustomCards>
    <LinearGradient
      colors={[
        Colors.primary_shades_bg_1,
        Colors.primary_shades_bg_3,
        Colors.primary_shades_bg_5,
      ]}
      style={styles.mergedGradientHeader}>
      <View style={styles.gradientHeaderContent}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.headerContent}>
          <View style={styles.topRow}>
            <View style={styles.dealerInfo}>
              <Text style={styles.dealerHeaderText}>
                {retailerList[0]?.DlrDealerName || 'N/A'} (
                {retailerList[0]?.IhRetailerCode || 'N/A'})
              </Text>
            </View>
          </View>
          <View style={styles.bottomRow}>
            <View style={styles.dateSection}>
              <View style={styles.dateRow}>
                <View style={styles.dateChip}>
                  <FontAwesome5
                    name="calendar-day"
                    size={12}
                    color={Colors.full_white}
                    style={styles.dateIcon}
                  />
                  <Text style={styles.dateChipText}>{fromDate}</Text>
                </View>
                <FontAwesome5
                  name="arrow-right"
                  size={8}
                  color={Colors.full_white}
                  style={styles.dateArrow}
                />
                <View style={styles.dateChip}>
                  <FontAwesome5
                    name="calendar-day"
                    size={12}
                    color={Colors.full_white}
                    style={styles.dateIcon}
                  />
                  <Text style={styles.dateChipText}>{toDate}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </LinearGradient>
  </CustomCards>
);

const styles = StyleSheet.create({
  mergedGradientHeader: {
    borderRadius: 8,
  },
  gradientHeaderContent: {
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    minHeight: 100,
  },
  premiumPattern: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  patternCircle1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.full_white + '08',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '20%',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '12',
  },
  headerContent: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  dealerInfo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dealerHeaderText: {
    fontSize: 13,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    marginBottom: 0,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    textAlign: 'center',
    lineHeight: 18,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  dateSection: {
    alignItems: 'flex-end',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '15',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
  },
  dateIcon: {
    marginRight: 4,
    marginLeft: 1,
  },
  dateChipText: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    marginLeft: 4,
    lineHeight: 14,
  },
  dateArrow: {
    marginHorizontal: 8,
    opacity: 0.8,
  },
});

export default SakshamOrderDashboardLvl3Header;
