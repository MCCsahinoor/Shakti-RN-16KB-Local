import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Pressable,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import SectionHeader from '../../../components/Header/SectionHeader';
import CustomUltraTable from '../../../components/CustomUltraTable';
import {TableColumn} from '../../DashboardDetails/GetPageConfig';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import OrderTimeline from './Common/OrderTimeline';
import {DashboardRepository} from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import {OrderProgressUseCase} from '../../../../domain/useCases/OrderProgress/OrderProgress.useCase';
import LottieView from 'lottie-react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';

const dashboardRepository = new DashboardRepository();
const orderProgressUseCase = new OrderProgressUseCase(dashboardRepository);

type ExtendedTableColumn = TableColumn & {
  getCellStyle?: (rowIndex: number, data: any[]) => ViewStyle;
  renderCell?: (item: any) => React.ReactNode;
};

export const OrdersThroughApp: React.FC<any> = ({
  data,
  userDetailsData,
  navigation,
  isLoading,
}) => { 
  // Filter out any null items and ensure data is an array
  const validData = Array.isArray(data)
    ? data.filter(item => item !== null)
    : [];
  const [loadingOrder, setLoadingOrder] = useState<string | null>(null);

  const TABLE_COLUMNS: ExtendedTableColumn[] = [
    {
      header: 'Date',
      dataKey: 'Date',
      width: 0.8,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Order No.',
      dataKey: 'OrderNumber',
      width: 1.5,
      cellType: 'TEXT' as const,
      renderCell: (item: any) => (
        <Pressable
          onPress={() => handleDebitNotePress(item)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
            alignContent: 'center',
          }}>
          <Text
            style={{
              fontSize: 10,
              marginRight: 5,
              fontFamily: Fonts.PoppinsRegular,
            }}>
            {item.OrderNumber}
          </Text>

          {loadingOrder === item.OrderNumber ? (
            <LottieView
              autoPlay
              loop
              style={{width: 17, height: 17}}
              source={require('../../../assets/lotty/contentLoader.json')}
            />
          ) : (
            <Ionicons
              name="information-circle"
              size={13}
              color={Colors.primary_shades_bg_4}
            />
          )}
        </Pressable>
      ),
    },
    {
      header: 'Value',
      dataKey: 'Value',
      width: 1,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Status',
      dataKey: 'OrderStatus',
      width: 1,
      cellType: 'TEXT' as const,
    },
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const handleDebitNotePress = async (item: any) => {
    setLoadingOrder(item.OrderNumber);
    try {
      // setModalVisible(true);
      const OrderProgressData = {
        OrderId: item.OrderNumber,
        dealerCode: userDetailsData.default_dlr_code ?? '',
      };
      const data = await orderProgressUseCase.execute(OrderProgressData);
      if (data && data.Steps) {
        setModalVisible(true);
        setOrderDetails(data.Steps.OrderSteps);
        setSelectedOrder(item.OrderNumber);
      } else {
        setOrderDetails(null);
        setModalVisible(false);
      }
    } catch (error: any) {
      console.log('error:', error);
      CommonToastModel('error', error.message, 5000);
    } finally {
      // setModalVisible(false);
      setLoadingOrder(null);
    }
  };

  const goDetail = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.OrdersThroughAppDetails,
    });
  };

  return (
    <View>
      <SectionHeader
        title="Orders Through App"
        directionUrl={true}
        goDetailsScreen={() => goDetail()}
      />
      <View style={styles.container}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={TABLE_COLUMNS.length as number}
            tableRowNo={5}
            tableColumnNo={TABLE_COLUMNS.length as number}
            showOpeningBalanceRow={false}
            showPagination={false}
          />
        ) : (
          <CustomUltraTable
            data={validData}
            columns={TABLE_COLUMNS}
            fontSize={10}
            autoAdjustRowHeight={true}
          />
        )}
      </View>
      <OrderTimeline
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        orderDetails={orderDetails}
        modalTitle={`Order No: ${selectedOrder} Status`}
      />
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
