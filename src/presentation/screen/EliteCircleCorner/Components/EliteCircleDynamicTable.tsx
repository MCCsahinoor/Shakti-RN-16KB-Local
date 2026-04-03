import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import TableShimmerLoader from './TableShimmerLoader';

export interface ColumnConfig<T = Record<string, unknown>> {
    /** Object key to display */
    key: keyof T;
    /** Column header label */
    header: string;
    /** Optional custom cell renderer */
    render?: (value: unknown, row: T) => React.ReactNode;
    /** Optional flex or width for column */
    flex?: number;
    /** Text alignment: 'left' | 'center' | 'right' */
    align?: 'left' | 'center' | 'right';
}

export interface EliteCircleDynamicTableProps<T = Record<string, unknown>> {
    /** Array of objects to bind to the table */
    data: T[];
    /** Column definitions. If not provided, keys from first object are used as headers */
    columns?: ColumnConfig<T>[];
    /** Show header row */
    showHeader?: boolean;
    /** Empty state message when no data */
    emptyMessage?: string;
    /** When true, shows table shimmer loader instead of content. Triggered from parent. */
    loading?: boolean;
}

function EliteCircleDynamicTable<T extends Record<string, unknown>>({
    data,
    columns,
    showHeader = true,
    emptyMessage = 'No data available',
    loading = false,
}: EliteCircleDynamicTableProps<T>) {
    const resolvedColumns: ColumnConfig<T>[] = React.useMemo(() => {
        if (columns && columns.length > 0) {
            return columns;
        }
        const firstRow = data[0];
        if (!firstRow) return [];
        return Object.keys(firstRow).map((key) => ({
            key: key as keyof T,
            header: key.charAt(0).toUpperCase() + key.slice(1),
            flex: 1,
        }));
    }, [columns, data]);

    const getAlignStyle = (align?: 'left' | 'center' | 'right') => {
        switch (align) {
            case 'left': return { alignItems: 'flex-start' as const };
            case 'right': return { alignItems: 'flex-end' as const };
            default: return { alignItems: 'center' as const };
        }
    };

    const getTextAlign = (align?: 'left' | 'center' | 'right') => {
        switch (align) {
            case 'left': return 'left' as const;
            case 'right': return 'right' as const;
            default: return 'center' as const;
        }
    };

    const renderCell = (value: unknown, row: T, col: ColumnConfig<T>) => {
        if (col.render) {
            return col.render(value, row);
        }
        return (
            <View style={styles.cellContent}>
                <Text
                    style={[styles.cellText, { textAlign: getTextAlign(col.align) }]}
                >
                    {String(value ?? '—')}
                </Text>
            </View>
        );
    };

    if (loading) {
        const shimmerColumns =
            resolvedColumns.length > 0
                ? resolvedColumns.map((col) => ({ flex: col.flex ?? 1 }))
                : undefined;
        return (
            <TableShimmerLoader
                columns={shimmerColumns}
                rowCount={8}
                showHeader={showHeader}
            />
        );
    }

    if (!data || data.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.emptyText}>{emptyMessage}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.table}>
                {showHeader && (
                    <View style={styles.headerRow}>
                        {resolvedColumns.map((col) => (
                            <View
                                key={String(col.key)}
                                style={[
                                    styles.headerCell,
                                    col.flex ? { flex: col.flex, flexShrink: 1 } : {},
                                    getAlignStyle(col.align),
                                ]}
                            >
                                <View style={styles.cellContent}>
                                    <Text
                                        style={[styles.headerText, { textAlign: getTextAlign(col.align) }]}
                                    >
                                        {col.header}
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </View>
                )}
                {data.map((row, rowIndex) => (
                    <View
                        key={rowIndex}
                        style={[
                            styles.bodyRow,
                            rowIndex % 2 === 1 && styles.bodyRowAlternate,
                        ]}
                    >
                        {resolvedColumns.map((col) => (
                            <View
                                key={String(col.key)}
                                style={[
                                    styles.bodyCell,
                                    col.flex ? { flex: col.flex, flexShrink: 1 } : {},
                                    getAlignStyle(col.align),
                                ]}
                            >
                                {renderCell(row[col.key], row, col)}
                            </View>
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 0,
        overflow: 'hidden',
        alignSelf: 'stretch',
    },
    table: {
        width: '100%',
    },
    headerRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 0,
        borderBottomWidth: 2,
        borderBottomColor: '#fdb340',
        backgroundColor: '#414141',
    },
    headerCell: {
        minWidth: 0,
        paddingHorizontal: 4,
        justifyContent: 'center',
    },
    headerText: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 11,
        color: '#fdb340',
    },
    bodyRow: {
        flexDirection: 'row',
        paddingVertical: 10,
        paddingHorizontal: 0,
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
    cellContent: {
        flex: 1,
        minWidth: 0,
        justifyContent: 'center',
    },
    cellText: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 11,
        color: Colors.full_white,
    },
    emptyText: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 14,
        color: Colors.color_gray,
        textAlign: 'center',
        paddingVertical: 20,
    },
});

export default EliteCircleDynamicTable;
