import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamOrderDashboardShimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.cardBox}>
        <View style={styles.premiumCardContent}>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.totalBox]}>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '30',
                    Colors.primary_shades_bg_5 + '80',
                    Colors.primary_shades_bg_5 + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.primary_shades_bg_5 + '20',
                    Colors.primary_shades_bg_5 + '60',
                    Colors.primary_shades_bg_5 + '20',
                  ]}
                />
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.invoiceBox]}>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.GreenColor + '30',
                    Colors.GreenColor + '80',
                    Colors.GreenColor + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.GreenColor + '20',
                    Colors.GreenColor + '60',
                    Colors.GreenColor + '20',
                  ]}
                />
              </View>
            </View>
          </View>
          <View style={styles.gridRow}>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.bergerBox]}>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.color_yellow + '30',
                    Colors.color_yellow + '80',
                    Colors.color_yellow + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.color_yellow + '20',
                    Colors.color_yellow + '60',
                    Colors.color_yellow + '20',
                  ]}
                />
              </View>
            </View>
            <View style={styles.gridCol}>
              <View style={[styles.valueBox, styles.selfBox]}>
                <ShimmerPlaceholder
                  style={styles.valueShimmer}
                  shimmerColors={[
                    Colors.color_purple + '30',
                    Colors.color_purple + '80',
                    Colors.color_purple + '30',
                  ]}
                />
                <ShimmerPlaceholder
                  style={styles.labelShimmer}
                  shimmerColors={[
                    Colors.color_purple + '20',
                    Colors.color_purple + '60',
                    Colors.color_purple + '20',
                  ]}
                />
              </View>
            </View>
          </View>
          <View style={styles.arrowIconContainer} pointerEvents="none">
            <View style={styles.arrowIconBackground}>
              <ShimmerPlaceholder
                style={styles.arrowIconShimmer}
                shimmerColors={[
                  Colors.primary_shades_bg_5 + '30',
                  Colors.primary_shades_bg_5 + '80',
                  Colors.primary_shades_bg_5 + '30',
                ]}
              />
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
  cardBox: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    marginBottom: 8,
  },
  premiumCardContent: {
    borderRadius: 12,
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 8,
    minHeight: 120,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  gridCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginHorizontal: 3,
    paddingVertical: 8,
    paddingHorizontal: 2,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.03,
    shadowRadius: 2,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  totalBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  invoiceBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  bergerBox: {
    backgroundColor: Colors.color_yellow + '15',
    borderColor: Colors.color_yellow,
  },
  selfBox: {
    backgroundColor: Colors.color_purple + '15',
    borderColor: Colors.color_purple,
  },
  valueShimmer: {
    width: 80,
    height: 18,
    borderRadius: 6,
    marginBottom: 6,
  },
  labelShimmer: {
    width: 60,
    height: 12,
    borderRadius: 4,
    marginTop: 4,
  },
  arrowIconContainer: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    zIndex: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.12,
    shadowRadius: 4,
  },
  arrowIconBackground: {
    backgroundColor: Colors.full_white,
    borderRadius: 18,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowIconShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});

export default SakshamOrderDashboardShimmer;
