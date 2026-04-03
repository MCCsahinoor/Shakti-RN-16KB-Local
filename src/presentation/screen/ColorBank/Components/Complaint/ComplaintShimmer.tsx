import React from 'react';
import {View, StyleSheet} from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ComplaintShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.container}>
        <LinearGradient
          style={{borderRadius: 8}}
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
          <View style={styles.headerContainer}>
            <View style={styles.idContainer}>
              <ShimmerPlaceholder
                style={styles.iconShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
              <ShimmerPlaceholder
                style={styles.idShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
            <View style={styles.statusContainer}>
              <ShimmerPlaceholder
                style={styles.badgeShimmer}
                shimmerColors={ShimmerHeaderColors}
              />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          <View style={styles.detailsGrid}>
            {/* First row - Depot and Dealer */}
            <View style={styles.detailItem}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={ShimmerColors}
              />
              <View>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
              </View>
            </View>
            <View style={[styles.detailItem, styles.fullWidth]}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_5 + '30',
                  Colors.primary_shades_bg_5 + '80',
                  Colors.primary_shades_bg_5 + '30',
                ]}
              />
              <View>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={[styles.valueShimmer]}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
              </View>
            </View>

            {/* Second row - Defect In and Defect Type */}
            <View style={styles.detailItem}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_5 + '30',
                  Colors.primary_shades_bg_5 + '80',
                  Colors.primary_shades_bg_5 + '30',
                ]}
              />
              <View>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
              </View>
            </View>
            <View style={[styles.detailItem]}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_5 + '30',
                  Colors.primary_shades_bg_5 + '80',
                  Colors.primary_shades_bg_5 + '30',
                ]}
              />
              <View>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={[styles.valueShimmer]}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
              </View>
            </View>

            {/* Third row - Complaint On */}
            <View style={styles.detailItem}>
              <ShimmerPlaceholder
                style={styles.detailIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_5 + '30',
                  Colors.primary_shades_bg_5 + '80',
                  Colors.primary_shades_bg_5 + '30',
                ]}
              />
              <View>
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={[styles.valueShimmer]}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
              </View>
            </View>
          </View>

          <View style={styles.actionButtonsContainer}>
            <View style={styles.buttonWrapper}>
              <View style={styles.buttonContainer}>
                <ShimmerPlaceholder
                  style={styles.buttonShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  container: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 0,
    elevation: 2,
    shadowColor: Colors.textColor,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
    padding: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    alignItems: 'center',
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 10,
    marginRight: 4,
  },
  idShimmer: {
    width: 150,
    height: 14,
    borderRadius: 4,
  },
  statusContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeShimmer: {
    width: 60,
    height: 20,
    borderRadius: 10,
  },
  contentContainer: {
    padding: 8,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '50%',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  fullWidth: {
    width: '100%',
  },
  detailIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 6,
    marginRight: 5,
    marginTop: 2,
  },
  labelShimmer: {
    width: 90,
    height: 15,
    borderRadius: 4,
    marginBottom: 2,
  },
  valueShimmer: {
    width: 130,
    height: 15,
    borderRadius: 4,
  },
  actionButtonsContainer: {
    marginTop: 'auto',
    paddingTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  buttonShimmer: {
    width: '100%',
    height: 32,
    borderRadius: 6,
  },
});

export default ComplaintShimmer;
