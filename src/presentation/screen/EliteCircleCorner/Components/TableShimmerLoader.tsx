import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ShimmerColorsGold } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

export interface TableShimmerColumnConfig {
    /** Column flex value - must match EliteCircleDynamicTable columns */
    flex?: number;
}

export interface TableShimmerLoaderProps {
    /** Column definitions - flex values to match table layout. Defaults to leaderboard columns */
    columns?: TableShimmerColumnConfig[];
    /** Number of shimmer rows to display */
    rowCount?: number;
    /** Whether to show header shimmer */
    showHeader?: boolean;
}

const DEFAULT_COLUMNS: TableShimmerColumnConfig[] = [
    { flex: 0.35 },
    { flex: 2 },
    { flex: 1.2 },
    { flex: 0.45 },
];

const TableShimmerLoader: React.FC<TableShimmerLoaderProps> = ({
    columns = DEFAULT_COLUMNS,
    rowCount = 8,
    showHeader = true,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.table}>
                {showHeader && (
                    <View style={styles.headerRow}>
                        {columns.map((col, colIndex) => (
                            <View
                                key={colIndex}
                                style={[
                                    styles.headerCell,
                                    col.flex ? { flex: col.flex } : {},
                                ]}
                            >
                                <ShimmerPlaceholder
                                    style={styles.shimmerBar}
                                    shimmerColors={ShimmerColorsGold}
                                />
                            </View>
                        ))}
                    </View>
                )}
                {Array.from({ length: rowCount }).map((_, rowIndex) => (
                    <View
                        key={rowIndex}
                        style={[
                            styles.bodyRow,
                            rowIndex % 2 === 1 && styles.bodyRowAlternate,
                        ]}
                    >
                        {columns.map((col, colIndex) => (
                            <View
                                key={colIndex}
                                style={[
                                    styles.bodyCell,
                                    col.flex ? { flex: col.flex } : {},
                                ]}
                            >
                                <ShimmerPlaceholder
                                    style={[
                                        styles.shimmerBar,
                                        colIndex === 1 && styles.shimmerBarWide,
                                    ]}
                                    shimmerColors={ShimmerColorsGold}
                                />
                            </View>
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 8,
        overflow: 'hidden',
        alignSelf: 'stretch',
    },
    table: {
        width: '100%',
    },
    headerRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderBottomWidth: 2,
        borderBottomColor: '#fdb340',
        backgroundColor: '#414141',
    },
    headerCell: {
        minWidth: 0,
        paddingHorizontal: 4,
        justifyContent: 'center',
    },
    bodyRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#ffffff15',
    },
    bodyRowAlternate: {
        backgroundColor: '#ffffff20',
    },
    bodyCell: {
        minWidth: 0,
        paddingHorizontal: 4,
        justifyContent: 'center',
    },
    shimmerBar: {
        height: 12,
        borderRadius: 4,
        width: '80%',
    },
    shimmerBarWide: {
        width: '90%',
    },
});

export default TableShimmerLoader;
