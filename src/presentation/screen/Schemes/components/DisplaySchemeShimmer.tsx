import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../components/CustomCards';
import { ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const DisplaySchemeShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          {/* Title and Chevron Row */}
          <View style={styles.titleRow}>
            <ShimmerPlaceholder
              style={styles.shimmerTitle}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerChevron}
              shimmerColors={ShimmerColors}
            />
          </View>
          
          {/* Date Row */}
          <View style={styles.dateRow}>
            {/* From Date */}
            <View style={styles.dateContainer}>
              <ShimmerPlaceholder
                style={styles.shimmerDateLabel}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerDateValue}
                shimmerColors={ShimmerColors}
              />
            </View>
            
            {/* To Date */}
            <View style={styles.dateContainer}>
              <ShimmerPlaceholder
                style={styles.shimmerDateLabel}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerDateValue}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  shimmerContainer: {
    padding: 10,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  shimmerTitle: {
    width: '75%',
    height: 18,
    borderRadius: 4,
  },
  shimmerChevron: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  shimmerDateLabel: {
    width: 35,
    height: 14,
    borderRadius: 3,
  },
  shimmerDateValue: {
    width: 80,
    height: 12,
    borderRadius: 3,
  },
});

export default DisplaySchemeShimmer;
