import React from 'react';
import {View, Text, StyleSheet, Alert, Pressable} from 'react-native';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import {TableColumn} from '../../DashboardDetails/GetPageConfig';

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Date',
    dataKey: 'ChequeBounceDate',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'CB. No.',
    dataKey: 'ChequeBounceNumber',
    width: 1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Description',
    dataKey: 'ChequeBounceDescription',
    width: 2,
    cellType: 'NUMBER' as const,
  },
];

export const HomeChequeBounces: React.FC<any> = ({
  data,
  navigation,
  isTopFiveLoading,
}) => {
  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CommonDashboardDetailsPage,
      params: {
        pageName: 'ChequeBounces',
      },
    });
  };
  return (
    <View>
      <SectionHeader
        title="Cheque Bounces"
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
