import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';

import { GetDashboardSalesProductLevelUseCase } from '../../../domain/useCases/PrimarySalesDetails/GetDashboardSalesProductLevel.UseCase';
import { PrimarySalesDetailsRepository } from '../../../infrastructure/repositories/PrimarySalesDetails/PrimarySalesDetailsRepository';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';

import { formatIndianCurrency } from '../../utils/formatIndianCurrency';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../theme/theme';
import { I_Get_Dashboard_Sales_Product_Level_Request } from '../../../domain/repositories/IPrimarySalesDetails';
import { GetDashboardSalesInvoiceLevelUseCase } from '../../../domain/useCases/PrimarySalesDetails/GetDashboardSalesInvoiceLevel.UseCase';
import CustomUltraTable from '../../components/CustomUltraTable';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import { styles } from './Style';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { PrimarySalesDateRangeShimmer } from './PrimarySalesProductsShimmer';
import { isRetailerUserGroup } from '../../utils/userGroupUtils';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { useUserDetails } from '../../hooks/userDetailsHooks';

const PrimarySalesProducts = ({ navigation, route }: any) => {
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = windowHeight * 0.5;
  const {
    selectedAccount,
    asOnDate,
    toDate,
    selectedValue,
    selectedType,
    userGroupCode,
  } = route?.params ?? {};

  const [isLoadingSales, setIsLoadingSales] = useState(true);
  const [invoiceDetails, setInvoiceDetails] = useState<any>([]);

  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const getInvoiceDetailsRepository = new GetDashboardSalesInvoiceLevelUseCase(
    new PrimarySalesDetailsRepository(),
  );
  const { userDetails, fetchUserDetails, isLoading } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);


  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);


  useEffect(() => {
    if (userDetailsData && selectedAccount) {
      GetInvoiceDetails();
    }
  }, [userDetailsData, isLoading, selectedAccount]);


  const GetInvoiceDetails = async () => {
    try {
      setIsLoadingSales(true);
      if (!userDetailsData) return;

      const params: I_Get_Dashboard_Sales_Product_Level_Request = {
        dealerCode: userDetailsData.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE ?? 'ALL',
        asOnDate: asOnDate,
        toDate: toDate,
        type: selectedValue.value,
        indicator: selectedType.lov_code,
      };
      const response = await getInvoiceDetailsRepository.execute(params);
      if (response?.data && response?.data.length > 0) {
        setInvoiceDetails(response.data);
      }
    } catch (error) {
      console.log('Dashboard sales error:', error);
    } finally {
      setIsLoadingSales(false);
    }
  };


  const tableColumns = [
    {
      header: 'No.',
      dataKey: 'trx_number',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Date',
      dataKey: 'sls_trx_date',
      width: 2,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Type',
      dataKey: 'sls_trx_type',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Ltrs',
      dataKey: 'ty_vol_ltr',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'KGs',
      dataKey: 'ty_vol_kg',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Value',
      dataKey: 'ty_val',
      width: 2,
      cellType: 'NUMBER' as const,
      renderCell: (row: any) => (
        <TouchableOpacity
          style={{ marginLeft: 6, marginTop: 3 }}
          onPress={() => {
            navigation.navigate('MainStack', {
              screen: COMMON_APP_ROUTE_NAME.InvoiceItemDetails,
              params: {
                pageName: 'LastInvoice',
                rowData: row,
                filterData: {
                  dealerCode: userDetailsData.default_dlr_code,
                  childCode: selectedAccount?.RTLR_CODE ?? 'ALL',
                  asOnDate: asOnDate,
                  toDate: toDate,
                  type: selectedValue.value,
                  indicator: selectedType.lov_code,
                },
              },
            });
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, alignContent: 'center', justifyContent: 'center', alignSelf: 'center' }}>
            <Text
              style={{
                fontFamily: Fonts.PoppinsRegular,
                fontSize: 10,
                color: Colors.textColor,
                lineHeight: 12
              }} >
              {row.ty_val}
            </Text>
            <IonIcon
              name="information-circle"
              size={11}
              color={Colors.primary_shades_bg_4}
            />
          </View>
        </TouchableOpacity>
      ),
    },
  ];

  const getInvoiceTableColumns = () => {
    if (isRetailerUserGroup(userGroupCode)) {
      return tableColumns.filter(column => column.dataKey !== 'ty_val');
    } else {
      return tableColumns;
    }
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle="Sales Invoice"
        height={100}
      />
      <View style={{ flex: 1 }}>
        {isLoadingSales ? (
          <PrimarySalesDateRangeShimmer />
        ) : (
          <View style={styles.headerContainer}>
            {selectedValue?.value === 'PERIOD' && asOnDate && toDate && (
              <View style={styles.dateRangeCard}>
                <View style={styles.dateBlock}>
                  <Icon
                    name="calendar-alt"
                    size={16}
                    color={Colors.primary_shades_bg_3}
                  />
                  <Text style={styles.dateLabelValue}>From: {asOnDate}</Text>
                </View>
                <View style={styles.dateDivider}>
                  <View style={styles.verticalLine} />
                </View>
                <View style={styles.dateBlock}>
                  <Icon
                    name="calendar-alt"
                    size={16}
                    color={Colors.primary_shades_bg_3}
                  />
                  <Text style={styles.dateLabelValue}>To: {toDate}</Text>
                </View>
              </View>
            )}
            <View style={styles.dateRangeContainer}>
              <Text style={styles.dateRangeText}>
                {selectedValue?.value ? `  ${selectedValue.value}` : ''}
                {selectedType?.lov_value ? ` | ${selectedType.lov_value}` : ''}
              </Text>
            </View>
          </View>
        )}

        {isLoadingSales ? (
          <View style={{ flex: 1, marginHorizontal: 10 }}>
            <CustomUltraTableShimmer
              headerColumnNo={tableColumns.length}
              tableRowNo={8}
              tableColumnNo={tableColumns.length}
            />
          </View>
        ) : (
          // <ScrollView contentContainerStyle={{ padding: 10, paddingBottom: 50 }}>
          <CustomUltraTable
            data={invoiceDetails}
            columns={getInvoiceTableColumns()}
            enableGrouping={true}
            groupByField="dlr_dealer_name"
            scrollable={true}
            maxHeight={tableHeight}
            fontSize={10}
            autoAdjustRowHeight
            showGroupTotals={true}
            pageSize={invoiceDetails.length}
          />
          // </ScrollView>
        )}
      </View>
    </>
  );
};

export default PrimarySalesProducts;
