import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {Colors, Fonts} from '../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Svg, {Path} from 'react-native-svg';
import {formatIndianCurrency} from '../utils/formatIndianCurrency';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import NoDataFound from './NoDataFound';

/**
 * CustomUltraTable Component
 *
 * Usage with auto-adjusting row height:
 * <CustomUltraTable
 *   data={data}
 *   columns={columns}
 *   autoAdjustRowHeight={true}
 *   fontSize={12}
 * />
 *
 * This will make rows automatically adjust their height based on content.
 * When autoAdjustRowHeight is true, the rowHeight prop is ignored.
 * When autoAdjustRowHeight is false (default), rows use the fixed rowHeight prop.
 */
interface TableColumn {
  header: string;
  dataKey: string;
  width: number;
  cellType: 'TEXT' | 'NUMBER' | 'BUTTON' | 'INPUT' | 'DROPDOWN';
  onChange?: (value: any, rowData: any) => void;
  onPress?: (rowData: any) => void;
  colorConditions?: Array<{
    fieldName: string;
    operator: 'EQUAL' | 'NOT_EQUAL' | 'GREATER_THAN' | 'LESS_THAN';
    compareValue: any;
    color: string;
  }>;
  actionIcon?: string;
  isGrowthColumn?: boolean;
  isGrowthColumnLY?: boolean;
  isGrowthColumnTY?: boolean;
  renderCell?: (item: any) => React.ReactNode | null;
}

interface CustomUltraTableProps {
  data: any[];
  columns: TableColumn[];
  enableGrouping?: boolean;
  groupByField?: string;
  onDeleteItem?: (
    item: any,
    allData: any[],
    index: number,
    iconName?: string,
  ) => void;
  highlightedRows?: number[];
  highlightColor?: string;
  showGroupTotals?: boolean;
  rowHeight?: number; // Keep for backward compatibility but won't be used for auto-sizing
  fontSize?: number;
  renderRow?: (item: any) => React.ReactNode | null;
  showLocalPagination?: boolean;
  showDynamicPagination?: boolean;
  currentPage?: number;
  totalPages?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  paginationInfo?: {
    page_no_desc?: string;
    remaining_page?: boolean;
  };
  scrollable?: boolean;
  maxHeight?: number;
  isLoadingContent?: boolean;
  autoAdjustRowHeight?: boolean; // New prop to enable auto-sizing
  headerFontSize?: number;
}

const CustomUltraTable: React.FC<CustomUltraTableProps> = ({
  data,
  columns,
  enableGrouping = false,
  groupByField = '',
  onDeleteItem,
  highlightedRows = [],
  highlightColor,
  showGroupTotals = false,
  rowHeight = 40,
  fontSize = 12,
  renderRow,
  showLocalPagination = false,
  showDynamicPagination = false,
  currentPage = 0,
  totalPages = 0,
  pageSize = 20,
  onPageChange,
  paginationInfo,
  scrollable = false,
  maxHeight = 400,
  isLoadingContent = false,
  autoAdjustRowHeight = false,
  headerFontSize = 12,
}): React.ReactElement => {
  const [localCurrentPage, setLocalCurrentPage] = useState(0);
  const rowsPerPage = pageSize;

  const effectiveCurrentPage = showDynamicPagination
    ? currentPage
    : localCurrentPage;
  const effectiveTotalPages = showDynamicPagination
    ? totalPages
    : Math.ceil(data.length / rowsPerPage);

  const groupedData = useMemo(() => {
    if (!enableGrouping || !groupByField) return null;
    return data.reduce((groups: {[key: string]: any[]}, item) => {
      const groupValue = item[groupByField]?.toString() || 'Other';
      groups[groupValue] = [...(groups[groupValue] || []), item];
      return groups;
    }, {});
  }, [data, enableGrouping, groupByField]);

  const getCellColor = (
    rowData: any,
    conditions: TableColumn['colorConditions'],
  ): string => {
    if (!conditions?.length) return '';
    return conditions.reduce((color, condition) => {
      const value = rowData[condition.fieldName];
      switch (condition.operator) {
        case 'EQUAL':
          return value === condition.compareValue ? condition.color : color;
        case 'NOT_EQUAL':
          return value !== condition.compareValue ? condition.color : color;
        case 'GREATER_THAN':
          return value > condition.compareValue ? condition.color : color;
        case 'LESS_THAN':
          return value < condition.compareValue ? condition.color : color;
        default:
          return color;
      }
    }, '');
  };

  const calculateGroupTotal = (groupData: any[], column: TableColumn) => {
    if (column.cellType !== 'NUMBER' || column.isGrowthColumn) return ' ';
    return groupData
      .reduce((sum, item) => {
        const value = item[column.dataKey];
        return sum + (isNaN(value) ? 0 : Number(value));
      }, 0)
      .toFixed(2);
  };

  const renderCell = (item: any, column: TableColumn, index: number) => {
    const value = item[column.dataKey];
    const cellColor = getCellColor(item, column.colorConditions);
    const isNegative = column.cellType === 'NUMBER' && Number(value) < 0;

    if (column.cellType === 'BUTTON') {
      return (
        <TouchableOpacity
          style={styles.buttonCell}
          onPress={() => onDeleteItem?.(item, data, index, 'trash')}>
          <FontAwesome name="trash" size={18} color={Colors.RedColor} />
        </TouchableOpacity>
      );
    }

    if (column.renderCell) {
      return column.renderCell(item);
    }

    return (
      <Text
        style={[
          styles.cellText,
          {fontSize},
          isNegative && styles.negativeValue,
          column.cellType === 'NUMBER' && styles.numberCell,
          cellColor && {color: cellColor},
        ]}>
        {column.cellType === 'NUMBER' ? formatIndianCurrency(value) : value}
      </Text>
    );
  };

  const renderRows = () => {
    if (!enableGrouping || !groupByField) {
      const currentPageData = showDynamicPagination
        ? data
        : data.slice(
            localCurrentPage * rowsPerPage,
            (localCurrentPage + 1) * rowsPerPage,
          );

      return currentPageData.map((row, rowIndex) => {
        if (renderRow) {
          const customRow = renderRow(row);
          if (customRow) return <View key={rowIndex}>{customRow}</View>;
        }

        return (
          <View
            key={rowIndex}
            style={[
              styles.rowTable,
              !autoAdjustRowHeight && {height: rowHeight},
              highlightedRows.includes(rowIndex) && {
                backgroundColor: highlightColor,
              },
              rowIndex === currentPageData.length - 1 && {borderBottomWidth: 0},
            ]}>
            {columns.map((column, colIndex) => (
              <View key={colIndex} style={[styles.cell, {flex: column.width}]}>
                <View style={{width: '100%'}}>
                  {renderCell(row, column, rowIndex)}
                </View>
              </View>
            ))}
          </View>
        );
      });
    }

    const flattenedData = Object.entries(groupedData || {}).reduce(
      (acc: any[], [groupName, items]) => {
        acc.push({isGroupHeader: true, groupName});
        acc.push(...items);
        if (showGroupTotals) acc.push({isGroupTotal: true, groupName, items});
        return acc;
      },
      [],
    );

    const pageData = showDynamicPagination
      ? flattenedData
      : flattenedData.slice(
          localCurrentPage * rowsPerPage,
          (localCurrentPage + 1) * rowsPerPage,
        );

    return pageData.map((item, index) => {
      if (item.isGroupHeader) {
        return (
          <View key={`group-${item.groupName}`} style={styles.groupHeader}>
            <Text style={styles.groupHeaderText}>{item.groupName}</Text>
          </View>
        );
      }

      if (item.isGroupTotal) {
        return (
          <View
            key={`total-${item.groupName}`}
            style={[styles.rowTable, styles.totalRow]}>
            {columns.map((column, colIndex) => (
              <View
                key={`total-cell-${colIndex}`}
                style={[styles.cell, {flex: column.width || 1}]}>
                <Text
                  style={[
                    styles.cellText,
                    styles.totalText,
                    column.cellType === 'NUMBER' && styles.numberCell,
                  ]}>
                  {column.cellType === 'NUMBER'
                    ? calculateGroupTotal(item.items, column)
                    : colIndex === 0
                    ? 'Total'
                    : ''}
                </Text>
              </View>
            ))}
          </View>
        );
      }

      return (
        <View
          key={`row-${index}`}
          style={[
            styles.rowTable,
            !autoAdjustRowHeight && {height: rowHeight},
            highlightedRows.includes(index) && {
              backgroundColor: highlightColor,
            },
            index === pageData.length - 1 && {borderBottomWidth: 0},
          ]}>
          {columns.map((column, colIndex) => (
            <View
              key={`cell-${colIndex}`}
              style={[styles.cell, {flex: column.width || 1}]}>
              <View style={{width: '100%'}}>
                {renderCell(item, column, index)}
              </View>
            </View>
          ))}
        </View>
      );
    });
  };

  const handlePageChange = (newPage: number) => {
    if (showDynamicPagination) {
      onPageChange?.(newPage);
    } else {
      setLocalCurrentPage(newPage);
    }
  };

  const renderTableContent = () => (
    <>
      {scrollable ? (
        <ScrollView
          style={[styles.scrollableContent, {maxHeight}]}
          showsVerticalScrollIndicator={true}
          bounces={false}>
          <View
            style={[
              styles.gradientContainer,
              isLoadingContent ? {minHeight: maxHeight} : {minHeight: 0},
            ]}>
            {isLoadingContent ? (
              <View style={[styles.loadingContainer, {minHeight: maxHeight}]}>
                <LottieView
                  source={require('../../presentation/assets/lotty/tableLoader.json')}
                  autoPlay
                  style={styles.loaderAnimation}
                />
              </View>
            ) : data.length === 0 ? (
              <View
                style={[
                  styles.noDataContainer,
                  {minHeight: Math.min(maxHeight, rowHeight * 2)},
                ]}>
                <NoDataFound isApiCall={true} forTable={true} />
              </View>
            ) : (
              renderRows()
            )}
          </View>
        </ScrollView>
      ) : (
        <View
          style={[
            styles.gradientContainer,
            isLoadingContent ? {minHeight: maxHeight} : {minHeight: 0},
          ]}>
          {isLoadingContent ? (
            <View style={[styles.loadingContainer, {minHeight: maxHeight}]}>
              <LottieView
                source={require('../../presentation/assets/lotty/tableLoader.json')}
                autoPlay
                style={styles.loaderAnimation}
              />
            </View>
          ) : data.length === 0 ? (
            <View
              style={[
                styles.noDataContainer,
                {minHeight: Math.min(maxHeight, rowHeight * 2)},
              ]}>
              <NoDataFound isApiCall={true} forTable={true} />
            </View>
          ) : (
            renderRows()
          )}
        </View>
      )}
    </>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.headerGradient}>
          {columns.map((column, index) => (
            <View key={index} style={[styles.headerCell, {flex: column.width}]}>
              <Text
                numberOfLines={1}
                style={[
                  styles.headerText,
                  column.cellType === 'NUMBER' && styles.numberCell,
                  {fontSize: headerFontSize || 12},
                ]}>
                {column.header}
              </Text>
            </View>
          ))}
        </LinearGradient>
      </View>
      {renderTableContent()}
      {(showLocalPagination || showDynamicPagination) && (
        <View style={styles.paginationContainer}>
          <View style={styles.paginationControls}>
            <TouchableOpacity
              onPress={() => handlePageChange(effectiveCurrentPage - 1)}
              disabled={effectiveCurrentPage <= 0 || isLoadingContent}
              style={[
                styles.paginationButton,
                (effectiveCurrentPage <= 0 || isLoadingContent) &&
                  styles.paginationButtonDisabled,
              ]}>
              <Svg
                width={16}
                height={17}
                viewBox="0 0 16 17"
                fill="none"
                style={{transform: [{rotate: '180deg'}]}}>
                <Path
                  d="M11.2762 8.63156L5.55347 8.63156M11.2762 8.63156C11.2762 8.11043 9.84958 7.1368 9.48784 6.771M11.2762 8.63156C11.2762 9.15269 9.84958 10.1263 9.48784 10.4921"
                  stroke={
                    effectiveCurrentPage <= 0 || isLoadingContent
                      ? Colors.primary_tints_bg_9
                      : Colors.full_white
                  }
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M1.61914 8.63154C1.61914 5.29865 1.61914 3.6322 2.61435 2.5968C3.60956 1.5614 5.21133 1.5614 8.41487 1.5614C11.6184 1.5614 13.2202 1.5614 14.2154 2.5968C15.2106 3.6322 15.2106 5.29865 15.2106 8.63154C15.2106 11.9644 15.2106 13.6309 14.2154 14.6663C13.2202 15.7017 11.6184 15.7017 8.41487 15.7017C5.21133 15.7017 3.60956 15.7017 2.61435 14.6663C1.61914 13.6309 1.61914 11.9644 1.61914 8.63154Z"
                  stroke={
                    effectiveCurrentPage <= 0 || isLoadingContent
                      ? Colors.primary_tints_bg_9
                      : Colors.full_white
                  }
                  strokeWidth="1.4"
                />
              </Svg>
            </TouchableOpacity>

            <View style={styles.paginationInfo}>
              {isLoadingContent ? (
                <View style={styles.paginationLoadingContainer}>
                  <ActivityIndicator
                    size="small"
                    color={Colors.primary_shades_bg_4}
                  />
                  <Text
                    style={[
                      styles.paginationText,
                      styles.paginationLoadingText,
                    ]}>
                    Loading...
                  </Text>
                </View>
              ) : (
                <Text style={styles.paginationText}>
                  {showDynamicPagination
                    ? paginationInfo?.page_no_desc ||
                      `Page ${currentPage + 1} of ${totalPages}`
                    : `Showing ${
                        localCurrentPage * rowsPerPage + 1
                      } to ${Math.min(
                        (localCurrentPage + 1) * rowsPerPage,
                        data.length,
                      )} of ${data.length} items`}
                </Text>
              )}
            </View>

            <TouchableOpacity
              onPress={() => handlePageChange(effectiveCurrentPage + 1)}
              disabled={
                isLoadingContent ||
                (showDynamicPagination
                  ? !paginationInfo?.remaining_page
                  : effectiveCurrentPage >= effectiveTotalPages - 1)
              }
              style={[
                styles.paginationButton,
                (isLoadingContent ||
                  (showDynamicPagination
                    ? !paginationInfo?.remaining_page
                    : effectiveCurrentPage >= effectiveTotalPages - 1)) &&
                  styles.paginationButtonDisabled,
              ]}>
              <Svg width={16} height={17} viewBox="0 0 16 17" fill="none">
                <Path
                  d="M11.2762 8.63156L5.55347 8.63156M11.2762 8.63156C11.2762 8.11043 9.84958 7.1368 9.48784 6.771M11.2762 8.63156C11.2762 9.15269 9.84958 10.1263 9.48784 10.4921"
                  stroke={
                    isLoadingContent ||
                    (showDynamicPagination
                      ? !paginationInfo?.remaining_page
                      : effectiveCurrentPage >= effectiveTotalPages - 1)
                      ? Colors.primary_tints_bg_9
                      : Colors.full_white
                  }
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <Path
                  d="M1.61914 8.63154C1.61914 5.29865 1.61914 3.6322 2.61435 2.5968C3.60956 1.5614 5.21133 1.5614 8.41487 1.5614C11.6184 1.5614 13.2202 1.5614 14.2154 2.5968C15.2106 3.6322 15.2106 5.29865 15.2106 8.63154C15.2106 11.9644 15.2106 13.6309 14.2154 14.6663C13.2202 15.7017 11.6184 15.7017 8.41487 15.7017C5.21133 15.7017 3.60956 15.7017 2.61435 14.6663C1.61914 13.6309 1.61914 11.9644 1.61914 8.63154Z"
                  stroke={
                    isLoadingContent ||
                    (showDynamicPagination
                      ? !paginationInfo?.remaining_page
                      : effectiveCurrentPage >= effectiveTotalPages - 1)
                      ? Colors.primary_tints_bg_9
                      : Colors.full_white
                  }
                  strokeWidth="1.4"
                />
              </Svg>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    zIndex: 1,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  headerGradient: {
    flex: 1,
    flexDirection: 'row',
  },
  scrollableContent: {
    flexGrow: 0,
  },
  headerCell: {
    padding: 8,
    paddingVertical: 14,
  },
  headerText: {
    fontSize: 11,
    color: Colors.full_white,
    fontFamily: Fonts.PoppinsMedium,
  },
  rowTable: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: Colors.full_white,
    backgroundColor: 'transparent',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    minHeight: 40,
  },
  cell: {
    padding: 8,
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    // backgroundColor: 'red',
  },
  buttonCell: {
    alignItems: 'center',
  },
  cellText: {
    fontSize: 12,
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    lineHeight: 18,
    flexWrap: 'wrap',
    fontFamily: Fonts.PoppinsRegular,
  },
  numberCell: {
    textAlign: 'right',
    flexWrap: 'wrap',
    width: '100%',
  },
  negativeValue: {
    color: 'red',
  },
  paginationContainer: {
    padding: 10,
    backgroundColor: Colors.full_white,
    borderTopWidth: 1,
    borderTopColor: Colors.primary_shades_bg_5 + '50',
  },
  paginationControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  paginationButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary_shades_bg_4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_9,
  },
  paginationButtonDisabled: {
    borderColor: Colors.primary_tints_bg_9,
    backgroundColor: Colors.full_white,
  },
  paginationInfo: {
    minWidth: 160,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  paginationText: {
    fontSize: 13,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
    letterSpacing: 0.2,
    textAlign: 'center',
  },
  groupHeader: {
    backgroundColor: '#f5f5f5',
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  groupHeaderText: {
    fontSize: 11,
    color: '#333',
    textAlign: 'center',
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 15,
  },
  totalRow: {
    backgroundColor: '#f8f9fa',
  },
  totalText: {
    fontFamily: Fonts.PoppinsSemiBold,
    color: '#333',
    fontSize: 10,
  },
  gradientContainer: {
    flex: 1,
    backgroundColor: Colors.primary_tints_bg_10,
    minHeight: 0,
    position: 'relative',
    zIndex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.full_white,
    minHeight: 200,
  },
  loaderAnimation: {
    width: 200,
    height: 200,
  },
  paginationLoadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  paginationLoadingText: {
    marginLeft: 4,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.full_white,
    padding: 20,
    minHeight: 80,
    width: '100%',
  },
  noDataText: {
    fontSize: 16,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsMedium,
  },
});

export default CustomUltraTable;
