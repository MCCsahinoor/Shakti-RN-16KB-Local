import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerHeaderColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const AccordionShimmer = () => {
  return (
    <View style={styles.accordionContainer}>
      <LinearGradient
        style={styles.accordionGradient}
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
        <View style={styles.accordionHeader}>
          <View style={styles.accordionTitleContainer}>
            <ShimmerPlaceholder
              style={styles.accordionIconShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.accordionTitleShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
          <View style={styles.accordionActionContainer}>
            <ShimmerPlaceholder
              style={styles.accordionCountShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
            <ShimmerPlaceholder
              style={styles.accordionArrowShimmer}
              shimmerColors={ShimmerHeaderColors}
            />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  accordionContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 3,
    shadowColor: Colors.textColor,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderWidth: 0,
  },
  accordionGradient: {
    borderRadius: 8,
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  accordionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  accordionIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  accordionTitleShimmer: {
    width: 120,
    height: 15,
    borderRadius: 4,
    flex: 1,
  },
  accordionActionContainer: {
    marginLeft: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionCountShimmer: {
    width: 60,
    height: 11,
    borderRadius: 4,
  },
  accordionArrowContainer: {
    backgroundColor: Colors.full_white + '20',
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionArrowShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});

export default AccordionShimmer;
