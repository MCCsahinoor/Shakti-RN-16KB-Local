import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import CustomCards from '../../components/CustomCards';
import { formatIndianCurrency } from '../../utils/formatIndianCurrency';
import { DashboardRepository } from '../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { SalesInvoiceItemLevelUseCase } from '../../../domain/useCases/Dashboard/SalesInvoiceItemLevel.useCase';
import { Colors, Fonts } from '../../theme/theme';
import CustomUltraTable from '../../components/CustomUltraTable';
import { TableColumn } from './GetPageConfig';
import { SalesInvoiceItem } from '../../../domain/entities/Dashboard/SalesInvoiceItem.entities';
import { ScrollView } from 'react-native-gesture-handler';
import CustomUltraTableShimmer from '../../components/Shimmer/CustomUltraTableShimmer';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TABLE_COLUMNS: TableColumn[] = [
  {
    header: 'Item',
    dataKey: 'SkuDesc',
    width: 4,
    cellType: 'TEXT' as const,
  },
  {
    header: 'NOP',
    dataKey: 'TyVolLtr',
    width: 1.1,
    cellType: 'TEXT' as const,
  },
  {
    header: 'Value',
    dataKey: 'TyVal',
    width: 1.1,
    cellType: 'NUMBER' as const,
  },
];

const InvoiceItemDetails = ({ navigation, route }: any) => {
  const dashboardRepository = new DashboardRepository();
  const salesInvoiceItemLevelUseCase = new SalesInvoiceItemLevelUseCase(
    dashboardRepository,
  );
  const { rowData, filterData } = route.params;
  const [dataTable, setDataTable] = useState<SalesInvoiceItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (filterData && rowData) {
      const data = {
        dealerCode: filterData.dealerCode,
        childCode: filterData.childCode,
        asOnDate: filterData.asOnDate,
        type: filterData.type,
        indicator: filterData.indicator,
        trxId: rowData.trx_inv_id || rowData.SlsTrxId,
        toDate: filterData.toDate,
      };
      setIsLoading(true);
      GetSalesInvoiceItemLevel(data);
    }
  }, [rowData, filterData]);

  const GetSalesInvoiceItemLevel = async (data: any) => {
    try {
      const response = await salesInvoiceItemLevelUseCase.execute(data);
      if (response?.NoOfRecord && response?.NoOfRecord > 0) {
        setDataTable(response.Data);
      } else {
        setDataTable([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Invoice Item Details'}
        height={100}
      />
      <ScrollView contentContainerStyle={styles.wrapper}>
        <View style={{ marginBottom: 10 }}>
          {filterData && rowData && (
            <CustomCards>
              <View style={styles.headerContainer}>
                {/* Invoice Header */}
                <View style={styles.invoiceHeader}>
                  <View style={styles.invoiceMainInfo}>
                    <Text style={styles.invoiceTitle} numberOfLines={2}>
                      {rowData.trx_desc1 || rowData.SlsTrxInd}
                    </Text>
                    <View style={styles.invoiceIdBadge}>
                      <Text style={styles.invoiceIdText}>
                        # {rowData.trx_inv_id || rowData.SlsTrxId}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.totalBadge}>
                    <Text style={styles.totalLabel}>Total</Text>
                    {rowData.TyVal && (
                      <Text style={styles.totalValue}>
                        {formatIndianCurrency(rowData.TyVal)}
                      </Text>
                    )}
                    {rowData.AmountDueOriginal && (
                      <Text style={styles.totalValue}>
                        {formatIndianCurrency(rowData.AmountDueOriginal)}
                      </Text>
                    )}
                  </View>
                </View>

                {/* Info Badges */}
                <View style={styles.badgesContainer}>
                  <View style={styles.badge}>
                    <Icon
                      name="event"
                      size={14}
                      color={Colors.primary_shades_bg_2}
                    />
                    <Text style={styles.badgeText}>{filterData.asOnDate}</Text>
                  </View>

                  <View style={styles.badge}>
                    <Icon
                      name="category"
                      size={14}
                      color={Colors.color_purple}
                    />
                    <Text style={styles.badgeText}>{filterData.type}</Text>
                  </View>

                  <View style={styles.badge}>
                    <Icon name="qr-code" size={14} color={Colors.GreenColor} />
                    <Text style={styles.badgeText}>{filterData.childCode}</Text>
                  </View>

                  <View style={styles.badge}>
                    <Icon name="label" size={14} color={Colors.color_amber} />
                    <Text style={styles.badgeText}>{filterData.repType || rowData.SlsTrxType}</Text>
                  </View>
                </View>
              </View>
            </CustomCards>
          )}
        </View>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={TABLE_COLUMNS.length}
            tableRowNo={5}
            tableColumnNo={TABLE_COLUMNS.length}
            showOpeningBalanceRow={false}
            showPagination={false}
          />
        ) : (
          <>
            {dataTable && dataTable.length > 0 && (
              <CustomUltraTable
                data={dataTable}
                columns={TABLE_COLUMNS}
                fontSize={10}
                autoAdjustRowHeight={true}
              />
            )}
          </>
        )}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: 7,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerContainer: {
    padding: 12,
  },
  invoiceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 10,
  },
  invoiceMainInfo: {
    flex: 1,
  },
  invoiceTitle: {
    fontFamily: Fonts.PoppinsSemiBold,
    fontSize: 14,
    color: Colors.textColor,
    marginBottom: 6,
    lineHeight: 20,
  },
  invoiceIdBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  invoiceIdText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 10,
    color: Colors.primary_shades_bg_5,
    lineHeight: 16,
  },
  totalBadge: {
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: 'flex-end',
    justifyContent: 'center',
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary_shades_bg_2,
  },
  totalLabel: {
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 10,
    color: Colors.textColor,
    marginBottom: 2,
  },
  totalValue: {
    fontFamily: Fonts.PoppinsBold,
    fontSize: 13,
    color: Colors.primary_shades_bg_2,
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  badgeText: {
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 10,
    color: Colors.textColor,
    lineHeight: 16,
  },
});

export default InvoiceItemDetails;
