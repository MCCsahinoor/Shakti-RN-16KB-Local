import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const OrderDetailCardShimmer = () => {
  return (
    <View style={styles.card}>
      <CustomCards style={styles.cardContainer}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerHeaderColors}
              style={styles.headerTextShimmer}
            />
          </View>
        </LinearGradient>
        <View style={styles.body}>
          <View style={styles.infoRow}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.iconShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.labelShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.valueShimmer}
            />
          </View>

          <View style={[styles.infoRow, { flex: 1 }]}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.iconShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.labelShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={[styles.valueShimmer, { flex: 1 }]}
            />
          </View>

          <View style={styles.infoRow}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.iconShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.labelShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.valueShimmer}
            />
          </View>

          <View style={styles.infoRow}>
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.iconShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.labelShimmer}
            />
            <ShimmerPlaceholder
              shimmerColors={ShimmerColors}
              style={styles.valueShimmer}
            />
          </View>

          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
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
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    backgroundColor: Colors.full_white,
    marginVertical: 6,
    overflow: 'hidden',
    elevation: 2,
  },
  cardContainer: {
    padding: 0,
  },
  header: {
    borderRadius: 8,
  },
  headerContent: {
    padding: 10,
  },
  headerTextShimmer: {
    width: '50%',
    height: 18,
    borderRadius: 4,
  },
  body: {
    padding: 10,
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  iconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  labelShimmer: {
    width: 80,
    height: 14,
    borderRadius: 4,
    marginRight: 6,
  },
  valueShimmer: {
    flex: 1,
    height: 14,
    borderRadius: 4,
  },
  actionButtonsContainer: {
    marginTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonShimmer: {
    flex: 1,
    height: 36,
    borderRadius: 6,
  },
});

export default OrderDetailCardShimmer;
