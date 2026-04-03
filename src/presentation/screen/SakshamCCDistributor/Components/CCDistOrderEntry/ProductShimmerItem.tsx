import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ProductShimmerItem: React.FC = () => {
  return (
    <View style={styles.productItemTouchable}>
      <View style={styles.productItemCard}>
        <View style={styles.productAccent} />
        <View style={styles.productInfoContainer}>
          <ShimmerPlaceholder
            style={styles.productTitleShimmer}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.productSubtitleShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
        <View style={styles.productCheckboxContainer}>
          <ShimmerPlaceholder
            style={styles.checkboxShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productItemTouchable: {
    marginBottom: 12,
    borderRadius: 14,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  productItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: Colors.full_white,
    paddingVertical: 16,
    paddingHorizontal: 16,
    minHeight: 70,
  },
  productAccent: {
    width: 5,
    height: '90%',
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5,
    marginRight: 14,
  },
  productInfoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  productTitleShimmer: {
    height: 18,
    borderRadius: 4,
    marginBottom: 8,
    width: '85%',
  },
  productSubtitleShimmer: {
    height: 14,
    borderRadius: 4,
    width: '60%',
  },
  productCheckboxContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxShimmer: {
    width: 26,
    height: 26,
    borderRadius: 15,
  },
});

export default ProductShimmerItem;
