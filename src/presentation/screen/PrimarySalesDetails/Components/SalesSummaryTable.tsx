import React from 'react';
import {View, Text, ScrollView} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {styles} from '../Style';
import {Colors, Fonts} from '../../../theme/theme';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import {isRetailerUserGroup} from '../../../utils/userGroupUtils';
import CustomButton from '../../../components/AllInputs/CustomButtons';

interface SalesSummaryTableProps {
  dashboardSummaryData: any[];
  goProducts: (item: any) => void;
  goInvoice: (item: any) => void;
  userGroupCode?: string;
}

const SalesSummaryTable: React.FC<SalesSummaryTableProps> = ({
  dashboardSummaryData,
  goProducts,
  goInvoice,
  userGroupCode,
}: any) => {
  if (!dashboardSummaryData || dashboardSummaryData.length === 0) return null;
  const shouldHideValueRow = isRetailerUserGroup(userGroupCode);

  return (
    <ScrollView contentContainerStyle={{padding: 16}}>
      <View style={styles.tableTopRow}>
        <View style={{flex: 1}} />
        <View style={styles.lastSyncedModern}>
          <FontAwesome
            name="clock-o"
            size={13}
            color={Colors.primary_shades_bg_5}
            style={{marginRight: 6}}
          />
          <Text style={styles.lastSyncedText}>
            Last synced on {dashboardSummaryData[0].asOn}{' '}
            {dashboardSummaryData[0].asOnT}
          </Text>
        </View>
      </View>

      <View style={styles.ultraTableWrapper}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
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
              Growth(%)
            </Text>
          </View>
        </LinearGradient>

        <LinearGradient
          colors={[Colors.primary_tints_bg_10, Colors.primary_tints_bg_8]}
          style={styles.ultraTableBodyGradient}>
          {/* Value Row */}
          {!shouldHideValueRow && (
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
          )}

          {/* Volume Row */}
          <View
            style={[
              styles.ultraTableRow,
              {borderBottomWidth: 0},
              shouldHideValueRow && {borderTopWidth: 0},
            ]}>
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

      <View style={styles.btns}>
        <View style={styles.buttonModern}>
          <CustomButton
            title="PRODUCTS"
            onPress={goProducts}
            isAPICall={false}
            disabled={false}
            radius={20}
            fontSize={13}
            paddingVertical={7}
            paddingHorizontal={18}
            type="Flat"
            bgColor={Colors.primary_shades_bg_5}
            fontFamily={Fonts.RobotoBold}
            iconName="cube"
            iconFamily="FontAwesome"
            iconPosition="left"
            useGradient={true}
            gradientColors={[
              Colors.primary_shades_bg_2,
              Colors.primary_shades_bg_5,
            ]}
          />
        </View>
        <View style={styles.buttonModern}>
          <CustomButton
            title="INVOICE"
            onPress={goInvoice}
            isAPICall={false}
            disabled={false}
            radius={20}
            fontSize={13}
            paddingVertical={7}
            paddingHorizontal={18}
            type="Flat"
            bgColor={Colors.GreenColor}
            fontFamily={Fonts.RobotoBold}
            iconName="receipt"
            iconFamily="FontAwesome5"
            iconPosition="left"
            useGradient={true}
            gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default SalesSummaryTable;
