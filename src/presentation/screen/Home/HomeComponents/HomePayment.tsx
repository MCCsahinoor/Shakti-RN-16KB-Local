import React from 'react';
import {View, Text, StyleSheet, Alert, Pressable} from 'react-native';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import {TableColumn} from '../../DashboardDetails/GetPageConfig';
import { Colors, Fonts } from '../../../theme/theme';

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Date',
    dataKey: 'PaymentDate',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Payment No.',
    dataKey: 'PaymentNumber',
    width: 1.5,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Amount',
    dataKey: 'PaymentAmount',
    width: 1.5,
    cellType: 'NUMBER' as const,
  },
  {
    header: 'Description',
    dataKey: 'PaymentDescription',
    width: 0.8,
    cellType: 'TEXT' as const,
    renderCell: (row: any) => (
      <View style={{flex: 1, alignItems: 'flex-end'}}>
        <Text style={{textAlign: 'right', fontSize: 11, color: Colors.textColor, lineHeight: 16, fontFamily: Fonts.PoppinsRegular}}>{row.PaymentDescription}</Text>
      </View>
    ),
  },
];

export const HomePayment: React.FC<any> = ({
  data,
  navigation,
  isTopFiveLoading,
}) => {
  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
      params: {
        pageName: 'Payment',
      },
    });
  };
  return (
    <View>
      <SectionHeader
        title="Payments"
        directionUrl={true}
        goDetailsScreen={() => goDetail()}
      />
      <View style={styles.container}>
        {isTopFiveLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={TABLE_COLUMNS.length as number}
            tableRowNo={5}
            tableColumnNo={TABLE_COLUMNS.length as number}
            showOpeningBalanceRow={false}
            showPagination={false}
          />
        ) : (
          <CustomUltraTable
            data={data}
            columns={TABLE_COLUMNS}
            fontSize={11}
            autoAdjustRowHeight={true}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  iconButton: {
    paddingHorizontal: 10,
  },
});
