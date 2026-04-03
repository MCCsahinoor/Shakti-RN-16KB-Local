import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, ShimmerColors } from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export const SingleShimmerCard = () => (
  <LinearGradient
    colors={[Colors.full_white, Colors.primary_tints_bg_8]}
    style={styles.categoryGradient}>
    <ShimmerPlaceholder
      style={styles.shimmerCircle}
      shimmerColors={ShimmerColors}
    />
    <ShimmerPlaceholder
      style={styles.shimmerLine}
      shimmerColors={ShimmerColors}
    />
  </LinearGradient>
);

const styles = StyleSheet.create({
  card: {
    width: '33.33%',
    padding: 4,
  },
  categoryGradient: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    position: 'relative',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },

  shimmerCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginBottom: 8,
  },
  shimmerLine: {
    width: 60,
    height: 14,
    borderRadius: 7,
    marginTop: 4,
  },
  categoryOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: Colors.primary_shades_bg + '20',
    borderRadius: 15,
    padding: 4,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_3 + '30',
  },
});

const CCDistOrderCategoryShimmer = () => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
    {Array.from({ length: 18 }).map((_, idx) => (
      <View key={idx} style={styles.card}>
        <SingleShimmerCard />
      </View>
    ))}
  </View>
);

export default CCDistOrderCategoryShimmer;
