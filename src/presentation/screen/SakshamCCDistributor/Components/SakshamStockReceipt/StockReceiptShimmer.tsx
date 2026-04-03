import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

// Stock Receipt Item Shimmer
const StockReceiptItemShimmer = () => {
  return (
    <View style={{marginBottom: 10}}>
      <CustomCards>
        <View style={styles.stockReceiptRow}>
          <View style={styles.stockReceiptContent}>
            <View style={styles.stockReceiptMainRow}>
              <View style={styles.stockReceiptHeaderLeft}>
                <View style={styles.iconAndIdRow}>
                  <ShimmerPlaceholder
                    style={styles.stockReceiptIconShimmer}
                    shimmerColors={ShimmerColors}
                    duration={1500}
                  />
                  <View style={styles.stockReceiptIdContainer}>
                    <ShimmerPlaceholder
                      style={styles.stockReceiptTextShimmer}
                      shimmerColors={ShimmerColors}
                      duration={1500}
                    />
                    <ShimmerPlaceholder
                      style={styles.stockReceiptDateContainerShimmer}
                      shimmerColors={ShimmerColors}
                      duration={1500}
                    />
                  </View>
                </View>
              </View>
              <View style={styles.stockReceiptActions}>
                <ShimmerPlaceholder
                  style={styles.actionIconShimmer}
                  shimmerColors={ShimmerColors}
                  duration={1500}
                />
                <ShimmerPlaceholder
                  style={styles.actionIconShimmer}
                  shimmerColors={ShimmerColors}
                  duration={1500}
                />
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  stockReceiptRow: {
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 0,
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  stockReceiptContent: {
    flex: 1,
    zIndex: 1,
  },
  stockReceiptMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stockReceiptHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  iconAndIdRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 12,
  },
  stockReceiptIdContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    flex: 1,
    gap: 4,
  },
  stockReceiptIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 8,
    marginTop: 2,
  },
  stockReceiptTextShimmer: {
    width: 80,
    height: 16,
    borderRadius: 4,
    marginBottom: 4,
  },
  stockReceiptDateContainerShimmer: {
    width: 60,
    height: 20,
    borderRadius: 8,
  },
  stockReceiptActions: {
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    flexDirection: 'row',
    gap: 8,
  },
  actionIconShimmer: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
});

export default StockReceiptItemShimmer;
