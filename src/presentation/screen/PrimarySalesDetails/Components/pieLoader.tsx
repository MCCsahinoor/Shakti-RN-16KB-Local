import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import {ShimmerColors} from '../../../theme/theme';

const {width} = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 3;

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PieLoader = () => {
  return (
    <>
      <View style={styles.container}>
        {[1].map((_, index) => (
          <View style={styles.card} key={index}>
            <ShimmerPlaceholder
              style={styles.countShimmer}
              shimmerColors={ShimmerColors}
            />
          </View>
        ))}
        {[1].map((_, index) => (
          <View style={styles.cardLine} key={index}>
            <ShimmerPlaceholder
              style={styles.countShimmerTwo}
              shimmerColors={ShimmerColors}
            />
          </View>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 8,
    width: '100%',
  },
  card: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  cardLine: {
    width: '100%',
    height: 30,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  countShimmer: {
    width: '80%',
    height: 200,
    borderRadius: 8,
  },
  countShimmerTwo: {
    width: '80%',
    height: 20,
    borderRadius: 8,
  },
  dateShimmer: {
    width: 60,
    height: 14,
    borderRadius: 4,
  },
  buttonShimmer: {
    width: 60,
    height: 18,
    borderRadius: 6,
    marginTop: 4,
  },
});

export default PieLoader;
