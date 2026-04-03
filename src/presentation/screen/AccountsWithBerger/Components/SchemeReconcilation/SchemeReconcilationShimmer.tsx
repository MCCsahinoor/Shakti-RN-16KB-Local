import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {Colors, ShimmerColors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SchemeReconcilationShimmer = () => {
  return (
    <View style={styles.dealerCard}>
      <View style={styles.dealerContent}>
        <View style={styles.textContainer}>
          <ShimmerPlaceholder
            style={styles.dealerNameShimmer}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            style={styles.codeButtonShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
        <ShimmerPlaceholder
          style={styles.downloadButtonShimmer}
          shimmerColors={ShimmerColors}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dealerCard: {
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    overflow: 'hidden',
    backgroundColor: Colors.full_white,
  },
  dealerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: 14,
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  dealerNameShimmer: {
    width: '80%',
    height: 18,
    borderRadius: 4,
    marginBottom: 6,
  },
  codeButtonShimmer: {
    width: 80,
    height: 24,
    borderRadius: 15,
  },
  downloadButtonShimmer: {
    width: 36,
    height: 36,
    borderRadius: 6,
  },
});

export default SchemeReconcilationShimmer;
