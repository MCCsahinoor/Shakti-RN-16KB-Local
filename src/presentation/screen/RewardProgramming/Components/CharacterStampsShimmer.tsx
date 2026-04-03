import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const CharacterStampsShimmer = () => {
  const stampCounts = [4, 7, 4];

  return (
    <View style={styles.container}>
      <ShimmerPlaceholder style={styles.titleShimmer} shimmerColors={ShimmerColors} />
      <ShimmerPlaceholder style={styles.subtitleShimmer} shimmerColors={ShimmerColors} />

      {stampCounts.map((count, rowIndex) => (
        <View key={rowIndex} style={styles.stampRow}>
          {Array.from({ length: count }).map((_, i) => (
            <ShimmerPlaceholder key={i} style={styles.stampShimmer} shimmerColors={ShimmerColors} />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#ffffff',
    margin: 10,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  titleShimmer: {
    width: 180,
    height: 20,
    borderRadius: 4,
    marginBottom: 4,
  },
  subtitleShimmer: {
    width: 240,
    height: 14,
    borderRadius: 4,
    marginBottom: 12,
  },
  stampRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 6,
  },
  stampShimmer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginHorizontal: 3,
  },
});

export default CharacterStampsShimmer;
