import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors, Fonts } from '../../../../theme/theme';

interface DespatchHeaderCardProps {
  retailerDetails: any;
}

const DespatchHeaderCard: React.FC<DespatchHeaderCardProps> = ({
  retailerDetails,
}) => {
  return (
    <CustomCards>
      <LinearGradient
        colors={[
          Colors.primary_shades_bg_1,
          Colors.primary_shades_bg_3,
          Colors.primary_shades_bg_5,
        ]}
        style={styles.headerGradient}>
        <View style={styles.premiumPattern}>
          <View style={styles.patternCircle1} />
          <View style={styles.patternCircle2} />
          <View style={styles.patternCircle3} />
        </View>
        <View style={styles.headerContentRow}>
          <FontAwesome5
            name="store"
            size={18}
            color={Colors.full_white}
            style={styles.headerIcon}
          />
          <View style={styles.headerInfoCol}>
            {retailerDetails.DlrDealerName ? (
              <Text style={styles.headerDealerSubtitle} numberOfLines={1}>
                {retailerDetails.DlrDealerName?.toUpperCase() || ''}
              </Text>
            ) : null}
            <View style={styles.headerDetailsRow}>
              <Text style={styles.headerDetailLabel}>Date: </Text>
              <Text style={styles.headerDetailValue}>
                {retailerDetails.InvDate}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </CustomCards>
  );
};

const styles = StyleSheet.create({
  headerGradient: {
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
  headerContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    zIndex: 2,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  headerIcon: {
    marginRight: 14,
  },
  headerInfoCol: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  headerDealerSubtitle: {
    fontSize: 12,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  headerDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  headerDetailLabel: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
    opacity: 0.8,
  },
  headerDetailValue: {
    fontSize: 10,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsBold,
    marginRight: 8,
  },
});

export default DespatchHeaderCard;
