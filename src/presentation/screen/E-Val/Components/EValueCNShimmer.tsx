import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const EValueCNShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          <View style={styles.contentRow}>
            {/* Icon Container */}
            <ShimmerPlaceholder
              style={styles.shimmerIcon}
              shimmerColors={ShimmerColors}
            />
            
            {/* Content Section */}
            <View style={styles.contentSection}>
              {/* Document Reference Number */}
              <ShimmerPlaceholder
                style={styles.shimmerDocRef}
                shimmerColors={ShimmerColors}
              />
              
              {/* Date Row */}
              <View style={styles.dateRow}>
                <ShimmerPlaceholder
                  style={styles.shimmerCalendarIcon}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.shimmerDate}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
            
            {/* Arrow Icon */}
            <ShimmerPlaceholder
              style={styles.shimmerArrow}
              shimmerColors={ShimmerColors}
            />
          </View>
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
    padding: 0,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  shimmerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  contentSection: {
    flex: 1,
  },
  shimmerDocRef: {
    width: '80%',
    height: 18,
    borderRadius: 4,
    marginBottom: 6,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  shimmerCalendarIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
  },
  shimmerDate: {
    width: '60%',
    height: 14,
    borderRadius: 4,
  },
  shimmerArrow: {
    width: 15,
    height: 15,
    borderRadius: 8,
    marginLeft: 10,
  },
});

export default EValueCNShimmer;
