
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../theme/theme';
import {formatIndianCurrency} from '../../utils/formatIndianCurrency';
import {COMMON_APP_ROUTE_NAME} from '../../routes/CommonAppRoutes';
import {I_Get_Dashboard_Sales_Trx_List_Request} from '../../../domain/repositories/ILastInvoiceRepository';

export type PageName =
  | 'DebitNotesDetail'
  | 'ChequeBounces'
  | 'LastInvoice'
  | 'CreditNotesDetails'
  | 'Payment'
  | 'CreditNotesSchemeDetails';

export interface TableColumn {
  dataKey: string;
  header: string;
  width: number;
  cellType: 'TEXT' | 'NUMBER';
  type?: 'number';
  renderCell?: (row: any) => React.ReactNode;
}

export const getPageConfig = (
  pageName: PageName,
  showTrxAlert: (row: any) => void,
  navigation: any,
  filterDataPassing: I_Get_Dashboard_Sales_Trx_List_Request | null,
): {headerTitle: string; tableColumns: TableColumn[]} => {
  switch (pageName) {
    case 'DebitNotesDetail':
    case 'ChequeBounces':
      return {
        headerTitle:
          pageName === 'ChequeBounces'
            ? 'Returned Cheques'
            : 'Debit Notes Detail',
        tableColumns: [
          {
            dataKey: 'TrxNumber',
            header: 'Doc No',
            width: 1.5,
            cellType: 'TEXT',
            renderCell: row => (
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => showTrxAlert(row)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    flex: 1,
                  }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      flex: 1,
                      fontFamily: Fonts.PoppinsRegular,
                      fontSize: 10,
                      color: Colors.textColor,
                      lineHeight: 14,
                    }}>
                    {row.TrxNumber}
                  </Text>
                  <IonIcon
                    name="information-circle"
                    size={16}
                    color={Colors.primary_shades_bg_4}
                  />
                </View>
              </TouchableOpacity>
            ),
          },
          {
            dataKey: 'TrxDt',
            header: 'Date',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'AmountDueOriginal',
            header: 'Amount',
            width: 1,
            type: 'number',
            cellType: 'NUMBER',
          },
        ],
      };

    case 'LastInvoice':
      return {
        headerTitle: 'Invoice',
        tableColumns: [
          {
            dataKey: 'TRXNO',
            header: 'Doc No',
            width: 1.2,
            cellType: 'TEXT',
          },
          {
            dataKey: 'TrxDt',
            header: 'Date',
            width: 1.2,
            cellType: 'TEXT',
          },
          {
            dataKey: 'TrxVolLtr',
            header: 'Ltrs',
            width: 1,
            type: 'number',
            cellType: 'NUMBER',
          },
          {
            dataKey: 'TrxVolKg',
            header: 'KGs',
            width: 1,
            type: 'number',
            cellType: 'NUMBER',
          },
          {
            dataKey: 'AmountDueOriginal',
            header: 'Amount',
            width: 2,
            type: 'number',
            cellType: 'NUMBER',
            renderCell: row => (
              <TouchableOpacity
                activeOpacity={0.7}
                style={{flex: 1}}
                onPress={() => {
                  navigation.navigate('MainStack', {
                    screen: COMMON_APP_ROUTE_NAME.InvoiceItemDetails,
                    params: {
                      pageName: 'LastInvoice',
                      rowData: row,
                      filterData: filterDataPassing,
                    },
                  });
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    flex: 1,
                    gap: 4,
                  }}
                >
                  <Text
                    numberOfLines={1}
                    style={{
                      flex: 1,
                      fontFamily: Fonts.PoppinsRegular,
                      fontSize: 10,
                      color: Colors.textColor,
                      lineHeight: 14,
                      textAlign: 'right',
                    }}
                  >
                    {formatIndianCurrency(row.AmountDueOriginal) ?? '-'}
                  </Text>
                  <IonIcon
                    name="information-circle"
                    size={16}
                    color={Colors.primary_shades_bg_4}
                  />
                </View>
              </TouchableOpacity>
            ),
          },
        ],
      };


    case 'CreditNotesDetails':
      return {
        headerTitle: 'Credit Notes Details',
        tableColumns: [
          {
            dataKey: 'TrxNumber',
            header: 'Doc No',
            width: 1.5,
            cellType: 'TEXT',
            renderCell: row => (
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => showTrxAlert(row)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    flex: 1,
                  }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      flex: 1,
                      fontFamily: Fonts.PoppinsRegular,
                      fontSize: 10,
                      color: Colors.textColor,
                      lineHeight: 14,
                    }}>
                    {row.TrxNumber}
                  </Text>
                  <IonIcon
                    name="information-circle"
                    size={16}
                    color={Colors.primary_shades_bg_4}
                  />
                </View>
              </TouchableOpacity>
            ),
          },
          {
            dataKey: 'TrxDt',
            header: 'Date',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'TrxTypeName',
            header: 'Doc Type',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'AmountDueOriginal',
            header: 'Amount',
            width: 1,
            type: 'number',
            cellType: 'NUMBER' as const,
          },
        ],
      };

    case 'CreditNotesSchemeDetails':
      return {
        headerTitle: 'Credit Notes Scheme Details',
        tableColumns: [
          {
            dataKey: 'TrxNumber',
            header: 'Doc No',
            width: 1.5,
            cellType: 'TEXT',
            renderCell: row => (
              <TouchableOpacity
                style={{flex: 1}}
                onPress={() => showTrxAlert(row)}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    flex: 1,
                  }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      flex: 1,
                      fontFamily: Fonts.PoppinsRegular,
                      fontSize: 10,
                      color: Colors.textColor,
                      lineHeight: 14,
                    }}>
                    {row.TrxNumber}
                  </Text>
                  <IonIcon
                    name="information-circle"
                    size={16}
                    color={Colors.primary_shades_bg_4}
                  />
                </View>
              </TouchableOpacity>
            ),
          },
          {
            dataKey: 'TrxDt',
            header: 'Date',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'TrxTypeName',
            header: 'Doc Type',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'AmountDueOriginal',
            header: 'Amount',
            width: 1,
            type: 'number',
            cellType: 'NUMBER',
          },
        ],
      };
    case 'Payment':
      return {
        headerTitle: 'Payment Details',
        tableColumns: [
          {
            dataKey: 'TrxNumber',
            header: 'Doc No',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'TrxDt',
            header: 'Date',
            width: 1.5,
            cellType: 'TEXT',
          },
          {
            dataKey: 'AmountDueOriginal',
            header: 'Amount',
            width: 1,
            type: 'number',
            cellType: 'NUMBER',
          },
        ],
      };


    default:
      return {
        headerTitle: 'Dashboard Details',
        tableColumns: [],
      };
  }
};
