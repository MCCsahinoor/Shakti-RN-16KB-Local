import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../../theme/theme';

interface DealerInfoCardProps {
  dealerName: string;
  orderId: string;
  orderDate?: string;
}

const DealerInfoCard: React.FC<DealerInfoCardProps> = ({
  dealerName,
  orderId,
  orderDate,
}) => {
  return (
    <CustomCards style={styles.cardBox}>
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
          <FontAwesome5
            name="receipt"
            size={18}
            color={Colors.full_white}
            style={styles.dealerIcon}
          />
          <View style={styles.dealerTextContainer}>
            <Text style={styles.dealerName}>{dealerName}</Text>
            <View style={styles.dealerDetailsRow}>
              <Text style={styles.dealerOrderId}>Invoice ID: {orderId}</Text>
              {orderDate && (
                <Text style={styles.dealerDate}> • Date: {orderDate}</Text>
              )}
            </View>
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
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    marginBottom: 6,
    overflow: 'hidden',
  },
  dealerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 10,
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
  dealerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dealerIcon: {
    marginRight: 12,
  },
  dealerTextContainer: {
    flex: 1,
  },
  dealerName: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
    lineHeight: 20,
    marginBottom: 4,
  },
  dealerOrderId: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white + 'E6',
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
    lineHeight: 16,
  },
  dealerDate: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white + 'E6',
    textShadowColor: Colors.primary_shades_bg_5,
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 2,
    lineHeight: 16,
  },
  dealerDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default DealerInfoCard;
