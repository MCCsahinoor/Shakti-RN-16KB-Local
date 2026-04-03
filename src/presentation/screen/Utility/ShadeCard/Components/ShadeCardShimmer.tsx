import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ShadeCardShimmer = () => {
  return (
    <View style={{ paddingHorizontal: 10, paddingTop: 20 }}>
      {[...Array(7)].map((_, index) => (
        <View key={index} style={{ marginBottom: 10 }}>
          <CustomCards>
            <View style={styles.cardRow}>
              {/* Left Image shimmer */}
              <ShimmerPlaceholder
                style={styles.imageShimmer}
                shimmerColors={ShimmerColors}
              />

              {/* Right Content shimmer */}
              <View style={styles.contentShimmer}>
                <View style={styles.titleWrapper}>
                  <ShimmerPlaceholder
                    style={styles.titleShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.iconShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </CustomCards>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imageShimmer: {
    width: '25%',
    height: 80,
    borderRadius: 10,
  },
  contentShimmer: {
    width: '75%',
    paddingLeft: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  titleShimmer: {
    width: '80%',
    height: 18,
    borderRadius: 4,
  },
  iconShimmer: {
    width: 24,
    height: 24,
    borderRadius: 4,
    marginRight: 10
  },
});

export default ShadeCardShimmer;
