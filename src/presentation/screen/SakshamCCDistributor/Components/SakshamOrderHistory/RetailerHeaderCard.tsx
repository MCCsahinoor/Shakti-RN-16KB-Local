import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';

interface RetailerHeaderCardProps {
  dealerName: string;
  orderId: string;
}

const RetailerHeaderCard: React.FC<RetailerHeaderCardProps> = ({
  dealerName,
  orderId,
}) => {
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
            size={16}
            color={Colors.full_white}
            style={styles.retailerIcon}
          />
          <View style={styles.retailerInfo}>
            <Text style={styles.retailerText}>
              {dealerName?.toUpperCase() || 'DEALER NAME'}
            </Text>
            <View style={styles.retailerDetails}>
              <Text style={styles.retailerCode}>
                ORDER ID: {orderId || 'N/A'}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  cardBox: {
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 8,
    overflow: 'hidden',
  },
  retailerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    minHeight: 48,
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
    top: -10,
    right: -10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.full_white + '20',
  },
  patternCircle2: {
    position: 'absolute',
    bottom: -15,
    left: -15,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.full_white + '10',
  },
  patternCircle3: {
    position: 'absolute',
    top: '50%',
    right: '15%',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.full_white + '12',
  },
  retailerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  retailerIcon: {
    marginRight: 8,
  },
  retailerInfo: {
    flex: 1,
  },
  retailerText: {
    fontSize: 13,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    marginBottom: 1,
  },
  retailerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  retailerCode: {
    fontSize: 10,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },
});

export default RetailerHeaderCard;
