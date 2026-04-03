import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface CCDistOrderSkuListShimmerProps {
  skuCount?: number;
}

const CCDistOrderSkuListShimmer: React.FC<CCDistOrderSkuListShimmerProps> = ({
  skuCount = 8,
}) => {
  const renderSkuItemShimmer = () => (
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
                  style={styles.stockShimmer}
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

  return (
    <View style={styles.mainContainer}>
      {Array.from({length: skuCount}, (_, index) => (
        <View key={index}>{renderSkuItemShimmer()}</View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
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
    width: '85%',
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
  stockShimmer: {
    height: 18,
    borderRadius: 4,
    width: '35%',
  },
  priceShimmer: {
    height: 18,
    borderRadius: 4,
    width: '25%',
  },
  rightSide: {
    alignItems: 'center',
    position: 'relative',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors.primary_shades_bg_5 + '30',
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 4,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    minWidth: 130,
    justifyContent: 'center',
  },
  quantityButtonShimmer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 4,
  },
  quantityInputShimmer: {
    width: 40,
    height: 36,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});

export default CCDistOrderSkuListShimmer;
