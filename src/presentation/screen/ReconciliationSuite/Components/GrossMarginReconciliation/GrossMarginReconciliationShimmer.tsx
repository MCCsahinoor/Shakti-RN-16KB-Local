import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import {
  Colors,
  ShimmerColors,
  ShimmerHeaderColors,
} from '../../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SummaryCardShimmer = () => (
  <View style={styles.summaryCard}>
    <ShimmerPlaceholder
      style={styles.shimmerSummaryTitle}
      shimmerColors={ShimmerColors}
    />
    <ShimmerPlaceholder
      style={styles.shimmerSummarySubtitle}
      shimmerColors={ShimmerColors}
    />
  </View>
);

const TableRowShimmer = ({ isSubtotal = false }: { isSubtotal?: boolean }) => (
  <View style={[styles.tableRow, isSubtotal && styles.subtotalRow]}>
    <View style={styles.labelContainer}>
      <ShimmerPlaceholder
        style={[styles.shimmerLabel, isSubtotal && styles.shimmerSubtotalLabel]}
        shimmerColors={isSubtotal ? ShimmerHeaderColors : ShimmerColors}
      />
    </View>
    <View style={styles.valueContainer}>
      <ShimmerPlaceholder
        style={[styles.shimmerValue, isSubtotal && styles.shimmerSubtotalValue]}
        shimmerColors={isSubtotal ? ShimmerHeaderColors : ShimmerColors}
      />
    </View>
  </View>
);

const TableShimmer = ({
  title,
  rowCount = 3,
  hasSubtotal = true,
}: {
  title: string;
  rowCount?: number;
  hasSubtotal?: boolean;
}) => (
  <View style={styles.tableContainer}>
    <LinearGradient
      colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
      style={styles.tableHeader}>
      <View style={styles.tableHeaderIconContainer}>
        <View style={styles.tableHeaderIcon}>
          <ShimmerPlaceholder
            style={styles.shimmerIcon}
            shimmerColors={ShimmerHeaderColors}
          />
        </View>
        <ShimmerPlaceholder
          style={styles.shimmerTableTitle}
          shimmerColors={ShimmerHeaderColors}
        />
      </View>
    </LinearGradient>
    <View style={styles.tableContent}>
      {Array.from({ length: rowCount - (hasSubtotal ? 1 : 0) }).map(
        (_, index) => (
          <TableRowShimmer key={index} />
        ),
      )}
      {hasSubtotal && <TableRowShimmer isSubtotal={true} />}
    </View>
  </View>
);

const GrossMarginReconciliationShimmer = () => (
  <View style={styles.mainContainer}>
    <ScrollView
      style={styles.dataContainer}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <SummaryCardShimmer />
      <TableShimmer title="Gross Details" rowCount={3} hasSubtotal={false} />
      <TableShimmer title="(A) On Bill" rowCount={6} hasSubtotal={true} />
      <TableShimmer
        title="(B) After Billing"
        rowCount={11}
        hasSubtotal={true}
      />
      <TableShimmer title="Expense (A+B)" rowCount={3} hasSubtotal={false} />
      <TableShimmer
        title="(C) Secondary Support"
        rowCount={7}
        hasSubtotal={true}
      />
      <TableShimmer
        title="Secondary Expense (C)"
        rowCount={3}
        hasSubtotal={false}
      />
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  dataContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: 8,
    paddingBottom: 80,
  },
  summaryCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 4,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderLeftWidth: 6,
    borderLeftColor: Colors.GreenColor,
  },
  tableContainer: {
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 3,
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  tableHeader: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  tableHeaderIconContainer: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.full_white + '20',
  },
  tableHeaderIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  tableTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.full_white,
    flex: 1,
    lineHeight: 18,
  },
  tableContent: {
    paddingHorizontal: 0,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.04)',
    minHeight: 40,
  },
  subtotalRow: {
    backgroundColor: Colors.GreenColor,
    borderRadius: 8,
    borderBottomWidth: 0,
    marginHorizontal: 0,
  },
  labelContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  valueContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  // Shimmer Styles
  shimmerSummaryTitle: {
    width: '75%',
    height: 16,
    borderRadius: 3,
    marginBottom: 4,
    marginLeft: 6,
  },
  shimmerSummarySubtitle: {
    width: '55%',
    height: 12,
    borderRadius: 3,
    marginLeft: 6,
  },
  shimmerLabel: {
    width: '75%',
    height: 13,
    borderRadius: 3,
    marginLeft: 6,
  },
  shimmerValue: {
    width: '50%',
    height: 13,
    borderRadius: 3,
    marginRight: 6,
  },
  shimmerSubtotalLabel: {
    width: '65%',
    height: 14,
    borderRadius: 3,
    marginLeft: 6,
  },
  shimmerSubtotalValue: {
    width: '55%',
    height: 14,
    borderRadius: 3,
    marginRight: 6,
  },
  shimmerIcon: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  shimmerTableTitle: {
    width: '75%',
    height: 16,
    borderRadius: 3,
    marginLeft: 8,
  },
});

export default GrossMarginReconciliationShimmer;
