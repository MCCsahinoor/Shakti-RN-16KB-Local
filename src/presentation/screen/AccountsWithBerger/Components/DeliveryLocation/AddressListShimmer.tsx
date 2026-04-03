import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const AddressListShimmer = () => {
  return (
    <View style={styles.container}>
      <View style={styles.shimmerItem}>
        <CustomCards>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.gradientContainer}>
            <View style={styles.header}>
              <View style={styles.titleContainer}>
                <ShimmerPlaceholder
                  style={styles.headerIconShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
                <ShimmerPlaceholder
                  style={styles.nameShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
              <View style={styles.headerRight}>
                <ShimmerPlaceholder
                  style={styles.statusBadgeShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
                <ShimmerPlaceholder
                  style={styles.deleteButtonShimmer}
                  shimmerColors={ShimmerHeaderColors}
                />
              </View>
            </View>
          </LinearGradient>

          <View style={styles.content}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.labelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.labelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>

              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.labelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.labelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>

              <View style={styles.infoItem}>
                <View style={styles.labelContainer}>
                  <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                  />
                  <ShimmerPlaceholder
                    style={styles.labelShimmer}
                    shimmerColors={ShimmerColors}
                  />
                </View>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
        </CustomCards>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  shimmerItem: {
    marginBottom: 10,
  },
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  nameShimmer: {
    width: 150,
    height: 18,
    borderRadius: 4,
  },
  statusBadgeShimmer: {
    width: 70,
    height: 24,
    borderRadius: 12,
  },
  deleteButtonShimmer: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  content: {
    padding: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  infoItem: {
    flex: 1,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  iconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 6,
  },
  labelShimmer: {
    width: 80,
    height: 14,
    borderRadius: 4,
  },
  valueShimmer: {
    width: '70%',
    height: 18,
    borderRadius: 4,
    marginLeft: 20,
  },
});

export default AddressListShimmer;
