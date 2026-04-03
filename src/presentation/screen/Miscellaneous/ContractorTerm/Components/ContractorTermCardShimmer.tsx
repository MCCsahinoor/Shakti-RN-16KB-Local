import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ContractorTermCardShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        {/* Gradient Header */}
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerContainer}
        >
          <View style={styles.headerContent}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerHeaderColors}
              style={styles.projectNameShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerHeaderColors}
              style={styles.statusBadgeShimmer}
            />
          </View>
        </LinearGradient>

        {/* Card Body */}
        <View style={styles.body}>
          <ShimmerPlaceholder
            shimmerColors={ShimmerColors}
            style={styles.userRowShimmer}
          />
          <ShimmerPlaceholder
            shimmerColors={ShimmerColors}
            style={styles.agreementTextShimmer}
          />

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.buttonShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.buttonShimmer}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  card: {
    borderRadius: 10,
    backgroundColor: Colors.full_white,
    elevation: 4,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },
  projectNameShimmer: {
    width: '60%',
    height: 18,
    borderRadius: 4,
  },
  statusBadgeShimmer: {
    width: 80,
    height: 20,
    borderRadius: 12,
  },
  body: {
    padding: 14,
  },
  userRowShimmer: {
    width: '40%',
    height: 16,
    borderRadius: 4,
    marginBottom: 12,
  },
  agreementTextShimmer: {
    width: '100%',
    height: 60,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  buttonShimmer: {
    flex: 1,
    height: 40,
    borderRadius: 8,
  },
});

export default ContractorTermCardShimmer;
