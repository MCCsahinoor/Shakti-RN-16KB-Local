import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import { Colors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamOrderDashboardLvl3Shimmer = () => {
  // Simulate 3 invoice rows per card for realism
  return (
    <View style={styles.wrapper}>
      <CustomCards style={styles.cardBox}>
        <View style={styles.touchableCard}>
          <LinearGradient
            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
            style={styles.gradientHeader}>
            <View style={styles.gradientHeaderContent}>
              <ShimmerPlaceholder
                style={styles.storeIconShimmer}
                shimmerColors={[
                  Colors.full_white + '40',
                  Colors.full_white + '80',
                  Colors.full_white + '40',
                ]}
              />
              <ShimmerPlaceholder
                style={styles.dealerNameShimmer}
                shimmerColors={[
                  Colors.full_white + '40',
                  Colors.full_white + '80',
                  Colors.full_white + '40',
                ]}
              />
            </View>
          </LinearGradient>
          <View style={styles.premiumCardContent}>
            {[0].map(rowIdx => (
              <View key={rowIdx} style={styles.gridRow}>
                {/* Invoice Date */}
                <View style={styles.gridCol}>
                  <View style={[styles.valueBox, styles.totalBox]}>
                    <View style={styles.valueRow}>
                      <ShimmerPlaceholder
                        style={styles.rupeeIconShimmer}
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
                {/* Total Value */}
                <View style={styles.gridCol}>
                  <View style={[styles.valueBox, styles.invoiceBox]}>
                    <View style={styles.valueRow}>
                      <ShimmerPlaceholder
                        style={styles.rupeeIconShimmer}
                        shimmerColors={[
                          Colors.GreenColor + '30',
                          Colors.GreenColor + '80',
                          Colors.GreenColor + '30',
                        ]}
                      />
                      <ShimmerPlaceholder
                        style={styles.valueShimmer}
                        shimmerColors={[
                          Colors.GreenColor + '30',
                          Colors.GreenColor + '80',
                          Colors.GreenColor + '30',
                        ]}
                      />
                    </View>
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
                {/* Self Serviced */}
                <View style={styles.gridCol}>
                  <View style={[styles.valueBox, styles.selfBox]}>
                    <View style={styles.valueRow}>
                      <ShimmerPlaceholder
                        style={styles.rupeeIconShimmer}
                        shimmerColors={[
                          Colors.color_purple + '30',
                          Colors.color_purple + '80',
                          Colors.color_purple + '30',
                        ]}
                      />
                      <ShimmerPlaceholder
                        style={styles.valueShimmer}
                        shimmerColors={[
                          Colors.color_purple + '30',
                          Colors.color_purple + '80',
                          Colors.color_purple + '30',
                        ]}
                      />
                    </View>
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
            ))}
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    marginBottom: 4,
  },
  touchableCard: {
    borderRadius: 10,
    overflow: 'hidden',
  },
  gradientHeader: {
    borderRadius: 8,
  },
  gradientHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  storeIconShimmer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  dealerNameShimmer: {
    height: 15,
    borderRadius: 6,
    width: '60%',
    alignSelf: 'center',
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
    borderRadius: 10,
    marginHorizontal: 2,
    paddingVertical: 8,
    paddingHorizontal: 2,
    shadowColor: Colors.color_gray,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    backgroundColor: Colors.full_white,
  },
  totalBox: {
    backgroundColor: Colors.primary_shades_bg_5 + '15',
    borderColor: Colors.primary_shades_bg_5,
  },
  invoiceBox: {
    backgroundColor: Colors.GreenColor + '15',
    borderColor: Colors.GreenColor,
  },
  selfBox: {
    backgroundColor: Colors.color_purple + '15',
    borderColor: Colors.color_purple,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
    gap: 2,
  },
  rupeeIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 1,
    marginTop: 1,
  },
  valueShimmer: {
    width: '60%',
    height: 15,
    borderRadius: 6,
    marginBottom: 0,
  },
  labelShimmer: {
    width: '80%',
    height: 10,
    borderRadius: 4,
    marginTop: 6,
    alignSelf: 'center',
  },
});

export default SakshamOrderDashboardLvl3Shimmer;
