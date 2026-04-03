import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../../theme/theme';
import { RetailerStockDetailsItem } from '../../../../../domain/entities/SakshamCCDistributor/RetailerStockDetails.entities';

interface SakshamRetailerStockHeaderProps {
  retailerDetails: RetailerStockDetailsItem;
  retailerInfo: any;
}

const SakshamRetailerStockHeader: React.FC<SakshamRetailerStockHeaderProps> = ({
  retailerDetails,
  retailerInfo,
}) => {
  if (!retailerDetails) return null;
  return (
    <CustomCards>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.mergedGradientHeader}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.headerRowMain}>
          <View style={styles.nameContainer}>
            <Text style={styles.dealerHeaderText}>
              {retailerDetails.DealerName}
            </Text>
          </View>
          <View style={styles.pillsRow}>
            <View style={styles.codePill}>
              <FontAwesome5
                name="warehouse"
                size={10}
                color={Colors.full_white}
                style={styles.pillIcon}
              />
              <Text style={styles.codePillText}>
                {retailerDetails?.DepotName}
              </Text>
            </View>
            {retailerInfo?.StockDate && (
              <View style={styles.dateChipRow}>
                <FontAwesome5
                  name="calendar-day"
                  size={10}
                  color={Colors.full_white}
                  style={styles.dateIcon}
                />
                <Text style={styles.dateChipText}>
                  {retailerInfo?.StockDate}
                </Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  mergedGradientHeader: {
    flexDirection: 'column',
    alignItems: 'stretch',
    justifyContent: 'center',
    borderRadius: 8,
    minHeight: 70,
    position: 'relative',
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
  headerRowMain: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    zIndex: 2,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  nameContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 8,
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dealerHeaderText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    textAlign: 'center',
    lineHeight: 18,
  },
  codePill: {
    backgroundColor: Colors.full_white + '15',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
  },
  pillIcon: {
    marginRight: 4,
  },
  codePillText: {
    color: Colors.full_white,
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    fontWeight: '600',
    letterSpacing: 0.5,
    lineHeight: 14,
  },
  dateChipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.full_white + '50',
  },
  dateIcon: {
    marginRight: 4,
  },
  dateChipText: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 14,
  },
});

export default SakshamRetailerStockHeader;
