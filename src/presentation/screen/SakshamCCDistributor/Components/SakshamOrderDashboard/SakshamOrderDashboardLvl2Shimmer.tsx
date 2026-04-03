import React from 'react';
import {View, StyleSheet} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {createShimmerPlaceholder} from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import {Colors} from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamOrderDashboardLvl2Shimmer = () => {
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.cardBox}>
        {/* Header shimmer */}
        <View style={styles.gradientHeader}>
          <ShimmerPlaceholder
            style={styles.iconShimmer}
            shimmerColors={['#bfc8e6', '#e3e8f5', '#bfc8e6']}
          />
          <ShimmerPlaceholder
            style={styles.headerTextShimmer}
            shimmerColors={[
              Colors.primary_shades_bg_5 + '30',
              Colors.primary_shades_bg_5 + '80',
              Colors.primary_shades_bg_5 + '30',
            ]}
          />
        </View>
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
        </View>
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 10,
  },
  cardBox: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    marginBottom: 4,
  },
  gradientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    minHeight: 32,
    marginBottom: 4,
  },
  iconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 6,
  },
  headerTextShimmer: {
    height: 16,
    borderRadius: 6,
    width: '70%',
  },
  premiumCardContent: {
    borderRadius: 10,
    backgroundColor: 'transparent',
    paddingVertical: 6,
    paddingHorizontal: 6,
    minHeight: 80,
    justifyContent: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  gridCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueBox: {
    width: '95%',
    aspectRatio: 1.9,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginHorizontal: 2,
    paddingVertical: 4,
    paddingHorizontal: 1,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.02,
    shadowRadius: 1,
    borderWidth: 1,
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
    width: 60,
    height: 16,
    borderRadius: 6,
    marginBottom: 4,
  },
  labelShimmer: {
    width: 40,
    height: 10,
    borderRadius: 4,
    marginTop: 2,
  },
});

export default SakshamOrderDashboardLvl2Shimmer;
