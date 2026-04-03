import React from 'react';
import {StyleSheet, View} from 'react-native';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const DeliveryLocationShimmerItem = () => {
  return (
    <View style={styles.shimmerItem}>
      <CustomCards>
        <View style={styles.shimmerContent}>
          <View style={styles.shimmerLeft}>
            <View style={styles.shimmerTextContainer}>
              <ShimmerPlaceholder
                style={styles.shimmerText}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.shimmerButton}
                shimmerColors={ShimmerColors}
              />
            </View>
          </View>
          <View style={styles.shimmerRight}>
            <ShimmerPlaceholder
              style={styles.shimmerActionButton}
              shimmerColors={ShimmerColors}
            />
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  shimmerItem: {
    marginBottom: 10,
  },
  shimmerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  shimmerLeft: {
    flex: 1,
    marginRight: 12,
  },
  shimmerTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: 8,
  },
  shimmerText: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginRight: 8,
  },
  shimmerButton: {
    width: 80,
    height: 24,
    borderRadius: 16,
  },
  shimmerRight: {
    width: 36,
    height: 36,
  },
  shimmerActionButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
});

export default DeliveryLocationShimmerItem;
