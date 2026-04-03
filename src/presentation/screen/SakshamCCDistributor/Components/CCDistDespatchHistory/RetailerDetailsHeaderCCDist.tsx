import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { CCDistDespatchRetailerDetailsItem } from '../../../../../domain/entities/SakshamCCDistributor/CCDistDespatchRetailerDetails.entities';

interface RetailerDetailsHeaderCCDistProps {
  retailerDetails: CCDistDespatchRetailerDetailsItem[];
}

const RetailerDetailsHeaderCCDist: React.FC<
  RetailerDetailsHeaderCCDistProps
> = ({ retailerDetails }) => {
  if (!retailerDetails || retailerDetails.length === 0) {
    return null;
  }
  const retailer = retailerDetails[0];
  return (
    <CustomCards style={styles.cardBox}>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.retailerGradient}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.retailerContent}>
          <FontAwesome6
            name="store"
            size={16}
            color={Colors.full_white}
            style={styles.retailerIcon}
          />
          <View style={styles.retailerInfo}>
            <Text style={styles.retailerText}>
              {retailer?.DlrDealerName?.toUpperCase() || ''}
              {retailer.IhRetailerCode && ` (${retailer.IhRetailerCode})`}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  cardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 10,
    overflow: 'hidden',
  },
  retailerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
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
    top: -15,
    right: -15,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '15%',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.full_white + '12',
  },
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  retailerIcon: {
    marginRight: 10,
  },
  retailerInfo: {
    flex: 1,
  },
  retailerText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    marginBottom: 2,
    lineHeight: 22,
  },
  retailerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  retailerCode: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  invoiceInfo: {
    fontSize: 9,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default RetailerDetailsHeaderCCDist;
