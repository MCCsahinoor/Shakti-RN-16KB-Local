import React from 'react';
import { StyleSheet, View } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';

const ShimmerCard = () => {
  return (
    <View style={styles.card}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.header}>
        <View style={styles.headerContent}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.icon}
            shimmerColors={ShimmerHeaderColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.headerText}
            shimmerColors={ShimmerHeaderColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.statusBadge}
            shimmerColors={ShimmerHeaderColors}
          />
        </View>
      </LinearGradient>

      {/* Body */}
      <View style={styles.body}>
        <View style={styles.textRow}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.label}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.value}
            shimmerColors={ShimmerColors}
          />
        </View>
        <View style={styles.textRow}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.label}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.value}
            shimmerColors={ShimmerColors}
          />
        </View>
        <View style={styles.textRow}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.label}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.value}
            shimmerColors={ShimmerColors}
          />
        </View>
        <View style={styles.textRow}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.label}
            shimmerColors={ShimmerColors}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            style={styles.address}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <ShimmerPlaceholder
          LinearGradient={LinearGradient}
          style={styles.button}
          shimmerColors={ShimmerColors}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    marginBottom: 15,
    overflow: 'hidden',
    backgroundColor: Colors.full_white,
    elevation: 2,
  },
  header: {
    height: 50,
    justifyContent: 'center',
    borderRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },
  icon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 10,
  },
  headerText: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginRight: 12,
  },
  statusBadge: {
    width: 60,
    height: 16,
    borderRadius: 8,
  },
  body: {
    padding: 12,
  },
  textRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    width: 60,
    height: 12,
    borderRadius: 4,
    marginRight: 6,
  },
  value: {
    flex: 1,
    height: 12,
    borderRadius: 4,
  },
  address: {
    flex: 1,
    height: 12,
    borderRadius: 4,
  },
  footer: {
    padding: 12,
    flexDirection: 'row',
    //justifyContent: 'flex-start',
    width: '100%',
  },
  button: {
    width: 320,
    height: 30,
    borderRadius: 6,
  },
});

export default ShimmerCard;
