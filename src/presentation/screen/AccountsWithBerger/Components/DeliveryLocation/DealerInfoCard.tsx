import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../../theme/theme';
import { IDealerWiseBillItem } from '../../../../../domain/entities/AccountsWithBerger/DealerWiseBillToList';

interface DealerInfoCardProps {
  dealerInfo: IDealerWiseBillItem;
}

const DealerInfoCard: React.FC<DealerInfoCardProps> = ({ dealerInfo }) => {
  return (
    <CustomCards>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.dealerGradient}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.dealerContent}>
          <FontAwesome6
            name="store"
            size={16}
            color={Colors.full_white}
            style={styles.dealerIcon}
          />
          <View style={styles.dealerInfo}>
            <Text style={styles.dealerText}>
              {dealerInfo.CustometType?.toUpperCase() || 'DEALER NAME'}
            </Text>
            <View style={styles.dealerDetails}>
              <Text style={styles.dealerCode}>
                Bill To: {dealerInfo.dlr_bill_to || 'N/A'}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  dealerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 60,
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
  dealerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  dealerIcon: {
    marginRight: 10,
  },
  dealerInfo: {
    flex: 1,
  },
  dealerText: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    marginBottom: 2,
  },
  dealerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dealerCode: {
    fontSize: 11,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    opacity: 0.9,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});

export default DealerInfoCard;
