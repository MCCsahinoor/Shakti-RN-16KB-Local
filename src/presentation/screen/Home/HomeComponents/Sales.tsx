import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Pressable,
  Animated,
  ViewStyle,
} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import {homeStyles} from '../HomeStyle/Home.Style';
import SectionHeader from '../../../components/Header/SectionHeader';
import {TableColumn} from '../../DashboardDetails/GetPageConfig';
import CustomUltraTable from '../../../components/CustomUltraTable';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CustomBasicDropdown from '../../../components/CustomBasicDropdown';
import DualBarChart from '../../../components/Graph/DualBarGraph';
import SalesSecondary from './SalesSecondary';
import {DashboardRepository} from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import {SecondarySalesUseCase} from '../../../../domain/useCases/Dashboard/SecondarySales.useCase';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {PrimarySalesGraphUseCase} from '../../../../domain/useCases/Dashboard/PrimerySalesGraph.useCase';
import {
  IPrimarySalesGraphCredentials,
  IDashboardSalesSummaryCredentials,
} from '../../../../domain/repositories/IDashboardRepository';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {DashboardSalesSummaryUseCase} from '../../../../domain/useCases/Dashboard/DashboardSalesSummary';
import {UpperCircuit} from '../../../components/svg/upperCircuit';
import {DownCircuit} from '../../../components/svg/downCircuit';
import SalesLoader from './loader/SalesLoader';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {DetailsIcon} from '../../../components/svg/details';
import moment from 'moment';
import {isRetailerUserGroup} from '../../../utils/userGroupUtils';

const primarySalesGraphUseCase = new PrimarySalesGraphUseCase(
  new DashboardRepository(),
);
const salesData = new SecondarySalesUseCase(new DashboardRepository());
const dashboardSalesSummaryData = new DashboardSalesSummaryUseCase(
  new DashboardRepository(),
);

const options = [
  {value: 'mtd', label: 'MTD'},
  {value: 'ytd', label: 'YTD'},
  {value: 'today', label: 'Today'},
];

// Extend the TableColumn type to include getCellStyle
type ExtendedTableColumn = TableColumn & {
  getCellStyle?: (rowIndex: number, data: any[]) => ViewStyle;
  renderCell?: (item: any) => React.ReactNode;
};

const TABLE_COLUMNS: ExtendedTableColumn[] = [
  {
    header: '',
    dataKey: 'date',
    width: 1.5,
    cellType: 'TEXT' as const,
    getCellStyle: (rowIndex: number, data: any[]) => ({
      borderBottomWidth: rowIndex === data.length - 1 ? 0 : 1,
    }),
  },
  {
    header: 'Last Year',
    dataKey: 'ly',
    width: 1,
    cellType: 'NUMBER' as const,
    getCellStyle: (rowIndex: number, data: any[]) => ({
      borderBottomWidth: rowIndex === data.length - 1 ? 0 : 1,
    }),
  },
  {
    header: 'This Year',
    dataKey: 'ty',
    width: 1,
    cellType: 'NUMBER' as const,
    getCellStyle: (rowIndex: number, data: any[]) => ({
      borderBottomWidth: rowIndex === data.length - 1 ? 0 : 1,
    }),
  },
  {
    header: 'Growth %',
    dataKey: 'growth',
    width: 1,
    cellType: 'NUMBER' as const,
    renderCell: (item: any) => (
      <View style={homeStyles.growthContainer}>
        <Text
          style={[
            homeStyles.growthText,
            {color: item.growth <= 0 ? Colors.RedColor : Colors.GreenColor},
          ]}>
          {item.growth}
        </Text>
        {item.growth > 0 ? (
          <UpperCircuit width={15} height={15} />
        ) : (
          <DownCircuit width={15} height={15} />
        )}
      </View>
    ),
  },
];

export const Sales: React.FC<any> = ({navigation}) => {
  const [salesType, setSalesType] = useState('primary');
  const [activeView, setActiveView] = React.useState<'grid' | 'pie'>('grid');
  const flipAnimation = React.useRef(new Animated.Value(0)).current;
  const [salesSecondaryData, setSalesSecondaryData] = useState<any>([]);
  const [period, setPeriod] = useState('mtd');
  const [graphPeriod, setGraphPeriod] = useState('mtd');
  const [primarySalesGraphData, setPrimarySalesGraphData] = useState<any>([]);
  const [graphLoader, setGraphLoader] = useState(false);
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [tableData, setTableData] = useState<any[]>([]);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [salesSummaryLoader, setSalesSummaryLoader] = useState(false);
  const [minDate, setMinDate] = useState<string | undefined>();

  // Fetch user details  from useUserDetails hook
  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  const getFilteredOptions = () => {
    if (activeView === 'pie') {
      return options.filter(option => option.value !== 'today');
    }
    return options;
  };

  const flipToNewView = (newView: 'grid' | 'pie') => {
    if (newView === activeView) return; // Prevent animation if same view

    // Reset period to mtd if switching to pie view and current period is ly
    if (newView === 'pie' && period === 'today') {
      setPeriod('mtd');
      changePeriod('mtd');
    }

    setActiveView(newView); // Update view immediately
    Animated.spring(flipAnimation, {
      toValue: 1,
      useNativeDriver: true,
      tension: 20,
      friction: 2,
    }).start(() => {
      flipAnimation.setValue(0);
    });
  };

  const animatedStyles = {
    transform: [
      {perspective: 1000},
      {
        rotateY: flipAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        }),
      },
    ],
    backfaceVisibility: 'hidden' as const,
  };

  useEffect(() => {
    SalesSecondaryData();
    PrimarySalesGraphData(period);
  }, []);

  const SalesSecondaryData = async () => {
    try {
      const secondaryData = await salesData.execute();
      setSalesSecondaryData(secondaryData);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  const formatTableData = (data: any, selectedPeriod: string) => {
    if (!data) return [];

    const periodKey = selectedPeriod.toUpperCase();
    const periodData = data[periodKey];

    if (!periodData) return [];

    if (isRetailerUserGroup(userDetailsData?.userGroupCode)) {
      return [
        {
          id: 2,
          date: 'Volume (in Conv. KL)',
          ly: periodData.SalesVoulmeData.last_year_value.toFixed(2),
          ty: periodData.SalesVoulmeData.current_year_value.toFixed(2),
          growth: periodData.SalesVoulmeData.growth_value.toFixed(2),
        },
      ];
    } else {
      return [
        {
          id: 1,
          date: 'Value (in Lacs)',
          ly: periodData.SalesValueData.last_year_value.toFixed(2),
          ty: periodData.SalesValueData.current_year_value.toFixed(2),
          growth: periodData.SalesValueData.growth_value.toFixed(2),
        },
        {
          id: 2,
          date: 'Volume (in Conv. KL)',
          ly: periodData.SalesVoulmeData.last_year_value.toFixed(2),
          ty: periodData.SalesVoulmeData.current_year_value.toFixed(2),
          growth: periodData.SalesVoulmeData.growth_value.toFixed(2),
        },
      ];
    }
  };

  const changePeriod = (value: string) => {
    if (activeView === 'pie') {
      setGraphPeriod(value);
      PrimarySalesGraphData(value);
    } else {
      setPeriod(value);
      setTableData(formatTableData(dashboardData, value));
    }
  };

  const PrimarySalesGraphData = async (periodValue: string) => {
    try {
      setGraphLoader(true);
      const data: IPrimarySalesGraphCredentials = {
        type: periodValue,
      };
      setPrimarySalesGraphData([]);
      const primarySalesGraphData = await primarySalesGraphUseCase.execute(
        data,
      );
      if (periodValue === 'mtd') {
        setPrimarySalesGraphData(
          primarySalesGraphData.graphMtdData[0].salesGraphData,
        );
      } else {
        setPrimarySalesGraphData(
          primarySalesGraphData.graphYtdData[0].salesGraphData,
        );
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setGraphLoader(false);
    }
  };

  // Fetch dashboard sales summary
  useEffect(() => {
    if (userDetailsData && userDetailsData.default_dlr_code) {
      setSalesSummaryLoader(true);
      getDashboardSalesSummary(userDetailsData.default_dlr_code);
    }
  }, [userDetailsData]);

  const getDashboardSalesSummary = async (dlr_code: string) => {
    try {
      const data: IDashboardSalesSummaryCredentials = {
        dealerCode: dlr_code,
      };
      const res = await dashboardSalesSummaryData.execute(data);
      setMinDate(res.MinDateForSales ?? moment().format('DD-MM-YYYY'));
      if (res) {
        setDashboardData(res);
        setTableData(formatTableData(res, period));
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      return null;
    } finally {
      setSalesSummaryLoader(false);
    }
  };

  const goDetailsScreen = () => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.PrimarySales,
      params: {
        minDate,
      },
    });
  };

  return (
    <View>
      <SectionHeader
        title="Sales"
        allowSwitch={true}
        onSwitchChange={value => {
          setSalesType(value);
        }}
      />
      {salesType === 'primary' ? (
        <>
          {graphLoader ? (
            <View style={homeStyles.salesShimmerContainer}>
              <CustomShimmerEffect
                count={1}
                height={200}
                width="100%"
                borderRadius={8}
              />
            </View>
          ) : (
            <View style={homeStyles.salesContainer}>
              <View style={homeStyles.salesHeaderContainer}>
                <CustomBasicDropdown
                  options={getFilteredOptions()}
                  defaultValue={activeView === 'pie' ? graphPeriod : period}
                  onChange={value => changePeriod(value)}
                  placeholder="Select"
                  containerStyle={{width: 60}}
                />

                <View style={homeStyles.salesIconContainer}>
                  <Pressable
                    style={homeStyles.salesIconButton}
                    onPress={() => flipToNewView('grid')}>
                    <Ionicons
                      name={activeView === 'grid' ? 'grid' : 'grid-outline'}
                      size={20}
                      color={
                        activeView === 'grid'
                          ? Colors.primary_shades_bg_5
                          : Colors.color_gray
                      }
                    />
                  </Pressable>
                  <Pressable
                    style={homeStyles.salesIconButton}
                    onPress={() => flipToNewView('pie')}>
                    <Ionicons
                      name={
                        activeView === 'pie' ? 'pie-chart' : 'pie-chart-outline'
                      }
                      size={22}
                      color={
                        activeView === 'pie'
                          ? Colors.primary_shades_bg_5
                          : Colors.color_gray
                      }
                    />
                  </Pressable>
                  <Pressable
                    onPress={() => goDetailsScreen()}
                    style={homeStyles.salesDetailsButton}>
                    <Text style={homeStyles.salesDetailsText}>Details</Text>
                    <DetailsIcon color={Colors.primary_shades_bg} />
                  </Pressable>
                </View>
              </View>
              <View style={homeStyles.salesChartContainer}>
                <Animated.View
                  style={[homeStyles.salesChartContainerInner, animatedStyles]}>
                  {activeView === 'grid' ? (
                    salesSummaryLoader ? (
                      <SalesLoader />
                    ) : (
                      <CustomUltraTable
                        data={tableData}
                        columns={TABLE_COLUMNS}
                        fontSize={11}
                        autoAdjustRowHeight={true}
                      />
                    )
                  ) : graphLoader ? (
                    <CustomShimmerEffect
                      count={1}
                      height={200}
                      width="100%"
                      borderRadius={8}
                    />
                  ) : (
                    <DualBarChart graphData={primarySalesGraphData} />
                  )}
                </Animated.View>
              </View>
            </View>
          )}
        </>
      ) : (
        <SalesSecondary salesSecondaryData={salesSecondaryData} />
      )}
    </View>
  );
};
