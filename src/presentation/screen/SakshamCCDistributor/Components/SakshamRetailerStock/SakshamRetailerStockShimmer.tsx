import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamRetailerStockShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        <View style={styles.cardContent}>
          <View style={styles.leftSection}>
            <ShimmerPlaceholder
              style={styles.iconShimmer}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.textShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>
          <ShimmerPlaceholder
            style={styles.statusShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
    marginHorizontal: 10,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: 'transparent',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconShimmer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  textShimmer: {
    height: 16,
    width: 120,
    borderRadius: 4,
  },
  statusShimmer: {
    height: 20,
    width: 80,
    borderRadius: 10,
  },
});

export default SakshamRetailerStockShimmer;
