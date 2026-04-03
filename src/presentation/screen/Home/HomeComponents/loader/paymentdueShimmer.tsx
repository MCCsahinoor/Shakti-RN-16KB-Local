import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import SectionHeader from '../../../../components/Header/SectionHeader';
import {ShimmerColors} from '../../../../theme/theme';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 3;

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PaymentDueShimmer = () => {
  return (
    <>
      <SectionHeader title="Payment Dues (For Payment Discount)" />
      <View style={styles.container}>
        {[1, 2, 3].map((_, index) => (
          <CustomCards key={index}>
            <View style={styles.card}>
              <ShimmerPlaceholder
                style={styles.countShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.dateShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.buttonShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
          </CustomCards>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  card: {
    width: CARD_WIDTH,
    height: 90,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countShimmer: {
    width: 30,
    height: 20,
    borderRadius: 6,
  },
  dateShimmer: {
    width: 60,
    height: 14,
    borderRadius: 4,
  },
  buttonShimmer: {
    width: 60,
    height: 18,
    borderRadius: 6,
    marginTop: 4,
  },
});

export default PaymentDueShimmer;
