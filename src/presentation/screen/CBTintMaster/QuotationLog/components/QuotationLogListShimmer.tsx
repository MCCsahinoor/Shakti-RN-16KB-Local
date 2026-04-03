import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const QuotationLogListShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          {/* Customer Name Row */}
          <View style={styles.nameRow}>
            <ShimmerPlaceholder
              style={styles.shimmerIcon}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerCustomerName}
              shimmerColors={ShimmerColors}
            />
          </View>

          {/* Phone and Action Row */}
          <View style={styles.phoneActionRow}>
            {/* Phone Section */}
            <View style={styles.phoneSection}>
              <ShimmerPlaceholder
                style={styles.shimmerIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerPhone}
                shimmerColors={ShimmerColors}
              />
            </View>

            {/* Action Icon */}
            <ShimmerPlaceholder
              style={styles.shimmerActionIcon}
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
    marginVertical: 10,
    marginHorizontal: 10,
  },
  shimmerContainer: {
    padding: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  phoneActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  phoneSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shimmerIcon: {
    width: 15,
    height: 15,
    borderRadius: 8,
    marginRight: 5,
  },
  shimmerCustomerName: {
    width: '75%',
    height: 16,
    borderRadius: 4,
  },
  shimmerPhone: {
    width: 120,
    height: 16,
    borderRadius: 4,
  },
  shimmerActionIcon: {
    width: 19,
    height: 19,
    borderRadius: 10,
  },
});

export default QuotationLogListShimmer;
