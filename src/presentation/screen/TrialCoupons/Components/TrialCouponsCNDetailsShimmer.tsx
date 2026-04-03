import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const TrialCouponsCNDetailsShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          {/* Date Section with Icon */}
          <View style={styles.dateSection}>
            <ShimmerPlaceholder
              style={styles.shimmerIcon}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerDate}
              shimmerColors={ShimmerColors}
            />
          </View>
          
          {/* Amount */}
          <ShimmerPlaceholder
            style={styles.shimmerAmount}
            shimmerColors={ShimmerColors}
          />
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  shimmerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  dateSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  shimmerIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginTop: 2,
  },
  shimmerDate: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  shimmerAmount: {
    width: 80,
    height: 16,
    borderRadius: 4,
  },
});

export default TrialCouponsCNDetailsShimmer;
