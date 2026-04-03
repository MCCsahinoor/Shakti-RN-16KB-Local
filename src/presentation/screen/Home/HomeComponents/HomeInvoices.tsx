import React from 'react';
import { View, Text, StyleSheet, Alert, Pressable } from 'react-native';
import { Colors, Fonts } from '../../../theme/theme';
import SectionHeader from '../../../components/Header/SectionHeader';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AnimatedBarChart from '../../../components/Graph/BarGraph';
import CustomUltraTable from '../../../components/CustomUltraTable';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import LastInvoice from '../../DashboardDetails/CommonDashboardDetailsPage';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import { TableColumn } from '../../DashboardDetails/GetPageConfig';
import { TopFiveInvoice } from '../../../../domain/entities/Dashboard/TopFiveInvoice.entities';

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Date',
    dataKey: 'Date',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Invoice Number',
    dataKey: 'InvoiceNumber',
    width: 1.5,
    cellType: 'TEXT' as const,
    renderCell: (row: any) => (
      <View
        style={{flex: 1, alignItems: 'center'}}>
        <Text style={{textAlign: 'center', fontSize: 11, color: Colors.textColor, lineHeight: 16, fontFamily: Fonts.PoppinsRegular}}>{row.InvoiceNumber}</Text>
      </View>
    ),
  },
  {
    header: 'Amount',
    dataKey: 'Value',
    width: 1.5,
    cellType: 'NUMBER' as const,
  },
];

export const HomeInvoices: React.FC<any> = ({ data, navigation, isLoading }) => {
  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
      params: {
        pageName: 'LastInvoice',
      },
    });
  };
  return (
    <View>
      <SectionHeader
        title="Invoices"
        directionUrl={true}
        goDetailsScreen={() => goDetail()}
      />
      <View style={styles.container}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={TABLE_COLUMNS.length}
            tableRowNo={5}
            tableColumnNo={TABLE_COLUMNS.length}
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
