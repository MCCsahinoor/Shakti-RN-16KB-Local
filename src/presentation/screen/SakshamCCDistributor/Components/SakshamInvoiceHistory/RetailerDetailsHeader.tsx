import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { RetailerDetailsItem } from '../../../../../domain/entities/SakshamCCDistributor/RetailerDetails.entities';

interface RetailerDetailsHeaderProps {
  retailerDetails: RetailerDetailsItem[];
}

const RetailerDetailsHeader: React.FC<RetailerDetailsHeaderProps> = ({
  retailerDetails,
}) => {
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
          <FontAwesome5
            name="store"
            size={18}
            color={Colors.full_white}
            style={styles.retailerIcon}
          />
          <View style={styles.retailerInfo}>
            <Text style={styles.retailerText}>
              {retailer.DealerName}({retailer.DealerCode})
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
    marginBottom: 16,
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
    top: -20,
    right: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.full_white + '10',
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
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  retailerIcon: {
    marginRight: 12,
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
    marginBottom: 4,
    lineHeight: 16,
  },
  retailerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  retailerCode: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  invoiceInfo: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default RetailerDetailsHeader;
