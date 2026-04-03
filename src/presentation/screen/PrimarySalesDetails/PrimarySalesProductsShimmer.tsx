import React from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import CustomCards from '../../components/CustomCards';
import {Colors, ShimmerColors, ShimmerHeaderColors} from '../../theme/theme';

export const PrimarySalesDateRangeShimmer = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.dateRangeCard}>
        <View style={styles.dateBlock}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerColors={ShimmerColors}
            style={styles.calendarIcon}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerColors={ShimmerColors}
            style={styles.dateText}
          />
        </View>
        <View style={styles.dateDivider}>
          <View style={styles.verticalLine} />
        </View>
        <View style={styles.dateBlock}>
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerColors={ShimmerColors}
            style={styles.calendarIcon}
          />
          <ShimmerPlaceholder
            LinearGradient={LinearGradient}
            shimmerColors={ShimmerColors}
            style={styles.dateText}
          />
        </View>
      </View>
      <ShimmerPlaceholder
        LinearGradient={LinearGradient}
        shimmerColors={ShimmerColors}
        style={styles.dateRangeText}
      />
    </View>
  );
};

const PrimarySalesProductsShimmer = () => {
  return (
    <View>
      <PrimarySalesDateRangeShimmer />

      {/* Group Section Shimmer - Repeat 2-3 times to show multiple categories */}
      {[1].map(groupIndex => (
        <View key={groupIndex} style={styles.groupSection}>
          {/* Group Header Bar Shimmer */}
          <LinearGradient
            colors={[Colors.GreenColor, Colors.color_dark_green]}
            style={styles.groupHeaderBar}>
            <View style={styles.groupHeaderTextContainer}>
              <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerHeaderColors}
                style={styles.groupHeaderText}
              />
            </View>
          </LinearGradient>

          {/* Product Cards Shimmer - Repeat 2-3 times per group */}
          {[1, 2, 3].map(cardIndex => (
            <View key={cardIndex} style={styles.cardWrapper}>
              <CustomCards>
                <View style={styles.brandCard}>
                  {/* Brand Header Shimmer */}
                  <View style={styles.brandHeaderContainer}>
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.brandHeaderText}
                    />
                  </View>

                  {/* Table Header Row Shimmer */}
                  <View style={styles.tableHeaderRow}>
                    <View style={styles.tableHeaderSpacer} />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.tableHeaderCell}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.tableHeaderCell}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.tableHeaderCell}
                    />
                  </View>

                  {/* Data Row 1: Value Shimmer */}
                  <View style={styles.dataRowSingle}>
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataLabel}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                  </View>

                  {/* Data Row 2: Volume Shimmer */}
                  <View style={styles.dataRowSingle}>
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataLabel}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                    <ShimmerPlaceholder
                      LinearGradient={LinearGradient}
                      shimmerColors={ShimmerColors}
                      style={styles.dataValue}
                    />
                  </View>
                </View>
              </CustomCards>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    marginBottom: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  dateRangeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f6fa',
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 11,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_3,
    marginHorizontal: 40,
    marginBottom: 8,
    alignSelf: 'stretch',
  },
  dateBlock: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  dateText: {
    width: 80,
    height: 12,
    borderRadius: 4,
    marginLeft: 8,
  },
  dateDivider: {
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verticalLine: {
    width: 1.5,
    height: 28,
    backgroundColor: Colors.primary_shades_bg_3,
    borderRadius: 1,
    opacity: 0.5,
  },
  dateRangeText: {
    width: 150,
    height: 12,
    borderRadius: 4,
    marginTop: 4,
  },
  groupSection: {
    marginBottom: 20,
  },
  groupHeaderBar: {
    backgroundColor: Colors.GreenColor,
    borderRadius: 8,
    marginBottom: 5,
  },
  groupHeaderTextContainer: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  groupHeaderText: {
    height: 16,
    borderRadius: 4,
    width: 120,
    alignSelf: 'center',
  },
  cardWrapper: {
    marginBottom: 10,
  },
  brandCard: {
    borderRadius: 10,
    marginBottom: 10,
    padding: 10,
  },
  brandHeaderContainer: {
    marginBottom: 10,
    marginTop: 2,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: Colors.primary_tints_bg_10,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_5,
    borderRadius: 6,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  brandHeaderText: {
    height: 16,
    borderRadius: 4,
    width: '70%',
  },
  tableHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
    marginTop: 4,
    paddingHorizontal: 2,
  },
  tableHeaderSpacer: {
    flex: 1.5,
  },
  tableHeaderCell: {
    flex: 1,
    height: 12,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  dataRowSingle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    marginTop: 2,
    paddingHorizontal: 2,
  },
  dataLabel: {
    flex: 1.5,
    height: 12,
    borderRadius: 4,
  },
  dataValue: {
    flex: 1,
    height: 12,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});

export default PrimarySalesProductsShimmer;
