import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const TrialCouponsCNShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          <View style={styles.contentSection}>
            {/* Document and Date */}
            <ShimmerPlaceholder
              style={styles.shimmerDocDate}
              shimmerColors={ShimmerColors}
            />
            
            {/* Amount */}
            <ShimmerPlaceholder
              style={styles.shimmerAmount}
              shimmerColors={ShimmerColors}
            />
          </View>
          
          {/* Icon Button */}
          <ShimmerPlaceholder
            style={styles.shimmerIconButton}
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
  contentSection: {
    flex: 1,
  },
  shimmerDocDate: {
    width: '85%',
    height: 16,
    borderRadius: 4,
    marginBottom: 6,
  },
  shimmerAmount: {
    width: '60%',
    height: 16,
    borderRadius: 4,
  },
  shimmerIconButton: {
    width: 25,
    height: 25,
    borderRadius: 25,
    marginLeft: 12,
  },
});

export default TrialCouponsCNShimmer;
