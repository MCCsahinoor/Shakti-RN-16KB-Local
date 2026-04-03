import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const EValueCNDetailsShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.shimmerContainer}>
          {/* Painter Name Row */}
          <View style={styles.nameRow}>
            <ShimmerPlaceholder
              style={styles.shimmerIcon}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.shimmerName}
              shimmerColors={ShimmerColors}
            />
          </View>
          
          {/* Phone and Date Row */}
          <View style={styles.infoRow}>
            {/* Phone Section */}
            <View style={styles.phoneSection}>
              <ShimmerPlaceholder
                style={styles.shimmerSmallIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerPhone}
                shimmerColors={ShimmerColors}
              />
            </View>
            
            {/* Date Section */}
            <View style={styles.dateSection}>
              <ShimmerPlaceholder
                style={styles.shimmerSmallIcon}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerDate}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
          
          {/* Divider */}
          <View style={styles.divider} />
          
          {/* Amount Row */}
          <View style={styles.amountRow}>
            <ShimmerPlaceholder
              style={styles.shimmerAmount}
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
    padding: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  shimmerIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  shimmerName: {
    flex: 1,
    height: 16,
    borderRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  phoneSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  shimmerSmallIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 4,
  },
  shimmerPhone: {
    width: '70%',
    height: 14,
    borderRadius: 4,
  },
  shimmerDate: {
    width: '60%',
    height: 14,
    borderRadius: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginBottom: 10,
  },
  amountRow: {
    alignItems: 'center',
  },
  shimmerAmount: {
    width: '50%',
    height: 18,
    borderRadius: 4,
    alignSelf: 'center',
  },
});

export default EValueCNDetailsShimmer;
