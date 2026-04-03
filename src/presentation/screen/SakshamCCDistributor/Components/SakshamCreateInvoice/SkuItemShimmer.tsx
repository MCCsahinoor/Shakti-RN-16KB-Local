import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SkuItemShimmer: React.FC = () => {
  return (
    <View style={styles.skuItemContainer}>
      <CustomCards>
        <View style={styles.skuItemContent}>
          <View style={styles.leftSide}>
            <View style={styles.skuHeader}>
              <ShimmerPlaceholder
                style={styles.skuTitleShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.skuCodeShimmer}
                shimmerColors={ShimmerColors}
              />
            </View>
            <View style={styles.skuDetails}>
              <View style={styles.detailRow}>
                <ShimmerPlaceholder
                  style={styles.iconShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.priceShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
          <View style={styles.rightSide}>
            <View style={styles.quantityContainer}>
              <ShimmerPlaceholder
                style={styles.quantityButtonShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.quantityInputShimmer}
                shimmerColors={ShimmerColors}
              />
              <ShimmerPlaceholder
                style={styles.quantityButtonShimmer}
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
  skuItemContainer: {
    marginBottom: 12,
  },
  skuItemContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSide: {
    flex: 1,
    marginRight: 12,
  },
  skuHeader: {
    marginBottom: 6,
  },
  skuTitleShimmer: {
    height: 20,
    borderRadius: 4,
    marginBottom: 4,
    width: '80%',
  },
  skuCodeShimmer: {
    height: 18,
    borderRadius: 4,
    width: '40%',
  },
  skuDetails: {
    gap: 4,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  priceShimmer: {
    height: 18,
    borderRadius: 4,
    width: '30%',
  },
  rightSide: {
    alignItems: 'center',
    position: 'relative',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.primary_shades_bg_5 + '50',
    backgroundColor: Colors.primary_tints_bg_10 + '50',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    minWidth: 130,
    justifyContent: 'center',
  },
  quantityButtonShimmer: {
    width: 30,
    height: 30,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  quantityInputShimmer: {
    width: 40,
    height: 36,
    marginHorizontal: 2,
    borderRadius: 4,
  },
});

export default SkuItemShimmer;
