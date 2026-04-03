import {Dimensions, StyleSheet, Text, View} from 'react-native';
import {RouteProp} from '@react-navigation/native';
import {useEffect, useState} from 'react';
import {XpOrderListResponse} from '../../../../domain/entities/XpLeadEntry/XpOrderList.entities';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';
import CustomUltraTable from '../../../components/CustomUltraTable';
import CustomCards from '../../../components/CustomCards';
import Icon from 'react-native-vector-icons/Ionicons';
import {Colors, Fonts} from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';

const XpOrderDtlList = ({
  route,
  navigation,
}: {
  route: RouteProp<{params: {orderInfo: any}}>;
  navigation: any;
}) => {
  const [orderDetailsList, setOrderDetailsList] = useState<
    XpOrderListResponse[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const xpLeadsRepository = new XpLeadsRepository();
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = windowHeight * 0.5;

  useEffect(() => {
    if (route?.params?.orderInfo?.OrderId) {
      getOrderDetails(route?.params?.orderInfo?.OrderId);
    }
  }, []);

  const getOrderDetails = async (orderId: number) => {
    setIsLoading(true);
    try {
      const res = await xpLeadsRepository.GetEshambandhOrderDetails({
        order_id: orderId.toString(),
      });
      setOrderDetailsList(res.OrderDetails || []);
    } catch (error) {
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  const tableColumns = [
    {
      header: 'Item Name',
      dataKey: 'ItemName',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Item SKU',
      dataKey: 'ItemSku',
      width: 1.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Quantity',
      dataKey: 'Qty',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Total Price',
      dataKey: 'FinalValue',
      width: 1.5,
      cellType: 'NUMBER' as const,
    },
  ];
  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Order Details'}
        borderRadius={10}
      />
      <View style={styles.headerContainer}>
        <CustomCards>
          <View style={styles.orderInfoContainer}>
            <View style={styles.orderInfoRow}>
              <View style={styles.iconContainer}>
                <Icon
                  name="receipt-outline"
                  size={16}
                  color={Colors.color_dark_green}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Order ID</Text>
                <Text style={styles.infoValue}>
                  {route?.params?.orderInfo?.OrderId || '--'}
                </Text>
              </View>
            </View>
            <View style={styles.dividerLine} />
            <View style={styles.orderInfoRow}>
              <View style={styles.iconContainer}>
                <Icon
                  name="checkmark-done-outline"
                  size={16}
                  color={Colors.color_dark_green}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Status</Text>
                <Text style={styles.infoValue}>
                  {route?.params?.orderInfo?.OrderStatus.toUpperCase() || '--'}
                </Text>
              </View>
            </View>
          </View>
        </CustomCards>
      </View>

      <View style={styles.tableContainer}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={orderDetailsList}
            columns={tableColumns}
            autoAdjustRowHeight
            fontSize={12}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  orderInfoContainer: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  orderInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: `${Colors.color_dark_green}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 10,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 13,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsMedium,
  },
  dividerLine: {
    height: 1,
    backgroundColor: Colors.full_whiteLThree,
    marginVertical: 2,
  },
  tableContainer: {
    flex: 1,
    padding: 10,
  },
});
export default XpOrderDtlList;
