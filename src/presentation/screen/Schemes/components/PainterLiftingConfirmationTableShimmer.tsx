import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SummaryCardShimmer = () => (
    <View style={styles.summaryCard}>
        <ShimmerPlaceholder
            style={styles.shimmerSummaryTitle}
            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
        />
        <ShimmerPlaceholder
            style={styles.shimmerSummarySubtitle}
            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
        />
    </View>
);

const TableRowShimmer = ({ isSubtotal = false }: { isSubtotal?: boolean }) => (
    <View style={[styles.tableRow, isSubtotal && styles.subtotalRow]}>
        <View style={styles.labelContainer}>
            <ShimmerPlaceholder
                style={[styles.shimmerLabel, isSubtotal && styles.shimmerSubtotalLabel]}
                shimmerColors={
                    isSubtotal
                        ? [
                            'rgba(255, 255, 255, 0.3)',
                            'rgba(255, 255, 255, 0.5)',
                            'rgba(255, 255, 255, 0.3)',
                        ]
                        : ['#dce0e5', '#f0f2f4', '#dce0e5']
                }
            />
        </View>
        <View style={styles.valueContainer}>
            <ShimmerPlaceholder
                style={[styles.shimmerValue, isSubtotal && styles.shimmerSubtotalValue]}
                shimmerColors={
                    isSubtotal
                        ? [
                            'rgba(255, 255, 255, 0.3)',
                            'rgba(255, 255, 255, 0.5)',
                            'rgba(255, 255, 255, 0.3)',
                        ]
                        : ['#dce0e5', '#f0f2f4', '#dce0e5']
                }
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
            <View style={styles.tableHeaderContainer}>
                <View style={styles.tableHeaderIcon}>
                    <ShimmerPlaceholder
                        style={styles.shimmerIcon}
                        shimmerColors={[
                            'rgba(255, 255, 255, 0.3)',
                            'rgba(255, 255, 255, 0.5)',
                            'rgba(255, 255, 255, 0.3)',
                        ]}
                    />
                </View>
                <ShimmerPlaceholder
                    style={styles.shimmerTableTitle}
                    shimmerColors={[
                        'rgba(255, 255, 255, 0.3)',
                        'rgba(255, 255, 255, 0.5)',
                        'rgba(255, 255, 255, 0.3)',
                    ]}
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

const PainterLiftingConfirmationTableShimmer = () => (
    <View style={styles.mainContainer}>
        <ScrollView
            style={styles.dataContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>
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
        padding: 16,
        paddingBottom: 100,
    },
    summaryCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        elevation: 6,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        borderLeftWidth: 3,
        borderLeftColor: Colors.GreenColor,
    },
    tableContainer: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        marginBottom: 16,
        elevation: 4,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        overflow: 'hidden',
    },
    tableHeader: {
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
    },
    tableHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: Colors.full_white + '20',
    },
    tableHeaderIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    tableTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.full_white,
        flex: 1,
    },
    tableContent: {
        paddingHorizontal: 0,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.04)',
        minHeight: 48,
    },
    subtotalRow: {
        backgroundColor: Colors.GreenColor,
        borderRadius: 12,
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
        height: 20,
        borderRadius: 4,
        marginBottom: 6,
        marginLeft: 8,
    },
    shimmerSummarySubtitle: {
        width: '55%',
        height: 14,
        borderRadius: 4,
        marginLeft: 8,
    },
    shimmerLabel: {
        width: '75%',
        height: 14,
        borderRadius: 4,
        marginLeft: 8,
    },
    shimmerValue: {
        width: '50%',
        height: 14,
        borderRadius: 4,
        marginRight: 8,
    },
    shimmerSubtotalLabel: {
        width: '65%',
        height: 16,
        borderRadius: 4,
        marginLeft: 8,
    },
    shimmerSubtotalValue: {
        width: '55%',
        height: 16,
        borderRadius: 4,
        marginRight: 8,
    },
    shimmerIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    shimmerTableTitle: {
        width: '75%',
        height: 20,
        borderRadius: 4,
        marginLeft: 10,
    },
});

export default PainterLiftingConfirmationTableShimmer;
