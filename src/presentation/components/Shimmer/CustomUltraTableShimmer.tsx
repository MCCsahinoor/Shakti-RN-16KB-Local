import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../CustomCards';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface CustomUltraTableShimmerProps {
  showOpeningBalanceRow?: boolean;
  showPagination?: boolean;
  showTableRow?: boolean;
  headerColumnNo?: number;
  tableRowNo?: number;
  tableColumnNo?: number;
}

const CustomUltraTableShimmer: React.FC<CustomUltraTableShimmerProps> = ({
  showOpeningBalanceRow = false,
  showPagination = true,
  showTableRow = true,
  headerColumnNo = 4,
  tableRowNo = 5,
  tableColumnNo = 4,
}) => {
  return (
    <View style={styles.wrapper}>
      <CustomCards>
        {/* Header Row */}
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]
          }
          style={styles.headerGradient}
        >
          <View style={styles.headerRow}>
            {Array(headerColumnNo)
              .fill(0)
              .map((_, index) => (
                <ShimmerPlaceholder
                  key={`header-${index}`}
                  style={styles.headerColumn}
                  shimmerColors={ShimmerHeaderColors}
                />
              ))}
          </View>
        </LinearGradient>

        {/* Opening Balance Row (spans all columns) */}
        {showOpeningBalanceRow && (
          <View style={styles.openingBalanceRow}>
            <ShimmerPlaceholder
              style={styles.openingBalanceLabel}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.openingBalanceAmount}
              shimmerColors={ShimmerColors}
            />
          </View>
        )}

        {/* Transaction Rows */}
        {showTableRow &&
          Array(tableRowNo)
            .fill(0)
            .map((_, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.transactionRow}>
                {Array(tableColumnNo)
                  .fill(0)
                  .map((_, colIndex) => (
                    <ShimmerPlaceholder
                      key={`col-${rowIndex}-${colIndex}`}
                      style={styles.dateColumn}
                      shimmerColors={ShimmerColors}
                    />
                  ))}
              </View>
            ))}

        {/* Pagination Bar */}
        {showPagination && (
          <View style={styles.paginationBar}>
            <ShimmerPlaceholder
              style={styles.paginationCircle}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.paginationShimmer}
              shimmerColors={ShimmerColors}
            />
            <ShimmerPlaceholder
              style={styles.paginationCircle}
              shimmerColors={ShimmerColors}
            />
          </View>
        )}
      </CustomCards>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  headerGradient: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerColumn: {
    flex: 1,
    height: 18,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  openingBalanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.full_white,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    position: 'relative',
    zIndex: 1,
  },
  openingBalanceLabel: {
    width: '50%',
    height: 20,
    borderRadius: 4,
  },
  openingBalanceAmount: {
    width: '40%',
    height: 20,
    borderRadius: 4,
    marginLeft: 'auto',
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    position: 'relative',
    zIndex: 1,
  },
  dateColumn: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  numberColumn: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  typeColumn: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  amountColumn: {
    flex: 1,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 2,
  },
  paginationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    backgroundColor: '#eaf0fa',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    marginTop: 8,
    gap: 12,
  },
  paginationShimmer: {
    width: 120,
    height: 18,
    borderRadius: 8,
  },
  paginationCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});

export default CustomUltraTableShimmer;
