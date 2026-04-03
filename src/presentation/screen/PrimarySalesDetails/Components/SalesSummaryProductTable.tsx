import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {styles} from '../Style';
import {Colors} from '../../../theme/theme';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';

interface SimpleSummaryTableProps {
  dashboardSummaryData: any[];
  header: string;
  subheader: string;
}

const SalesSummaryProductTable: React.FC<SimpleSummaryTableProps> = ({
  dashboardSummaryData,
  header,
  subheader,
}) => {
  if (!dashboardSummaryData || dashboardSummaryData.length === 0) return null;

  return (
    <ScrollView contentContainerStyle={{padding: 16}}>
      <View style={{marginBottom: 16}}>
        <Text
          style={{
            fontSize: 18,
            fontWeight: 'bold',
            color: Colors.primary_shades_bg_5,
          }}>
          {header}
        </Text>
        <Text style={{fontSize: 14, color: Colors.primary_tints_bg_7}}>
          {subheader}
        </Text>
      </View>

      <View style={styles.ultraTableWrapper}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_5, Colors.primary_shades_bg_3]}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          style={styles.ultraTableHeaderGradient}>
          <View style={styles.ultraTableHeaderRow}>
            <Text
              style={[
                styles.ultraTableHeaderCell,
                styles.ultraTableHeaderCellLeft,
                {flex: 2},
              ]}>
              Type
            </Text>
            <Text style={styles.ultraTableHeaderCell}>LY</Text>
            <Text style={styles.ultraTableHeaderCell}>TY</Text>
            <Text
              style={[
                styles.ultraTableHeaderCell,
                styles.ultraTableHeaderCellRight,
              ]}>
              Growth %
            </Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={[Colors.primary_tints_bg_10, Colors.primary_tints_bg_7]}
          start={{x: 0, y: 0}}
          end={{x: 0, y: 1}}
          style={styles.ultraTableBodyGradient}>
          <View style={styles.ultraTableRow}>
            <Text
              style={[
                styles.ultraTableCell,
                styles.ultraTableCellLeft,
                {flex: 2},
              ]}>
              Value (In Lacs)
            </Text>
            <Text style={styles.ultraTableCell}>
              {formatIndianCurrency(dashboardSummaryData[0].ly_val)}
            </Text>
            <Text style={styles.ultraTableCell}>
              {formatIndianCurrency(dashboardSummaryData[0].ty_val)}
            </Text>
            <Text
              style={[
                styles.ultraTableCell,
                styles.ultraTableCellRight,
                {
                  color:
                    dashboardSummaryData[0].gr_val > 0
                      ? Colors.GreenColor
                      : Colors.RedColor,
                },
              ]}>
              {formatIndianCurrency(dashboardSummaryData[0].gr_val)}%
            </Text>
          </View>

          <View style={[styles.ultraTableRow, {borderBottomWidth: 0}]}>
            <Text
              style={[
                styles.ultraTableCell,
                styles.ultraTableCellLeft,
                {flex: 2},
              ]}>
              Volume (In Conv.KL)
            </Text>
            <Text style={styles.ultraTableCell}>
              {formatIndianCurrency(dashboardSummaryData[0].ly_vol)}
            </Text>
            <Text style={styles.ultraTableCell}>
              {formatIndianCurrency(dashboardSummaryData[0].ty_vol)}
            </Text>
            <Text
              style={[
                styles.ultraTableCell,
                styles.ultraTableCellRight,
                {
                  color:
                    dashboardSummaryData[0].gr_vol > 0
                      ? Colors.GreenColor
                      : Colors.RedColor,
                },
              ]}>
              {formatIndianCurrency(dashboardSummaryData[0].gr_vol)}%
            </Text>
          </View>
        </LinearGradient>
      </View>
    </ScrollView>
  );
};

export default SalesSummaryProductTable;
