import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Animated,
} from 'react-native';
import React from 'react';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import moment from 'moment';
import {useCallback, useState, useRef, useEffect} from 'react';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {XpLeadTypeResponse} from '../../../../domain/entities/XpLeadEntry/XpLeadType';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {useFocusEffect} from '@react-navigation/native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {Colors, Fonts} from '../../../theme/theme';
import {XpLeadDashboardResponse} from '../../../../domain/entities/XpLeadEntry/XpLeadDashboard.entities';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomDashboardShimmer from './Components/customDashboardShimmer';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import VerticalBarChart from '../../../components/Graph/VerticalBarChart';
import Ionicons from 'react-native-vector-icons/Ionicons';
import LinearGradient from 'react-native-linear-gradient';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import {IGetXCLeadDashBoardDataParams} from '../../../../domain/repositories/IXpLeadsRepository';
import NoDataFound from '../../../components/NoDataFound';
import CustomFooter from '../../../components/CustomFooter';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

// Helper function to get dates based on period
const getDatesForPeriod = (period: 'MTD' | 'YTD') => {
  const today = moment();
  if (period === 'MTD') {
    return {
      fromDate: today.clone().startOf('month').format('DD-MM-YYYY'),
      toDate: moment().format('DD-MM-YYYY'),
    };
  } else {
    // YTD - Financial year starts in April (month 3 in moment, 0-indexed)
    const fyStartYear = today.month() >= 3 ? today.year() : today.year() - 1;
    const fyStartDate = moment({year: fyStartYear, month: 3, date: 1});
    return {
      fromDate: fyStartDate.format('DD-MM-YYYY'),
      toDate: moment().format('DD-MM-YYYY'),
    };
  }
};

// Helper to get financial year start (Apr 1) in ISO format
const getFinancialYearStartISO = (): string => {
  const today = moment();
  const fyStartYear = today.month() >= 3 ? today.year() : today.year() - 1;
  return moment({year: fyStartYear, month: 3, date: 1}).format('YYYY-MM-DD');
};

// Helper to get today's date in ISO format
const getTodayISO = (): string => moment().format('YYYY-MM-DD');

const LeadDashboard = ({navigation}: any) => {
  const [selectedPeriod, setSelectedPeriod] = useState<'MTD' | 'YTD'>('MTD');
  const initialDates = getDatesForPeriod('MTD');
  const [fromDate, setFromDate] = useState(initialDates.fromDate);
  const [toDate, setToDate] = useState(initialDates.toDate);
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [leadTypeList, setLeadTypeList] = useState<XpLeadTypeResponse[]>([]);
  const xpLeadsRepository = new XpLeadsRepository();
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<XpLeadTypeResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [leadDashboardList, setLeadDashboardList] = useState<
    XpLeadDashboardResponse[]
  >([]);
  const [isDashboardLoading, setIsDashboardLoading] = useState(false);
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [activeView, setActiveView] = useState<'grid' | 'chart'>('grid');
  const flipAnimation = useRef(new Animated.Value(0)).current;
  const [isApiCall, setIsApiCall] = useState(false);

  // Update dates when period changes
  useEffect(() => {
    const dates = getDatesForPeriod(selectedPeriod);
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
  }, [selectedPeriod]);

  const flipToNewView = (newView: 'grid' | 'chart') => {
    if (newView === activeView) return;
    setActiveView(newView);
    Animated.spring(flipAnimation, {
      toValue: 1,
      useNativeDriver: true,
      tension: 20,
      friction: 2,
    }).start(() => {
      flipAnimation.setValue(0);
    });
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      getLeadTypeList();
      fetchUserDetails();
      return () => {
        setLeadDashboardList([]);
        setIsApiCall(false);
        setIsDashboardLoading(false);
      };
    }, []),
  );

  const handleReset = () => {
    const dates = getDatesForPeriod(selectedPeriod);
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
    setSelectedType(null);
  };

  const getLeadTypeList = async () => {
    try {
      setIsTypeLoading(true);
      const response = await xpLeadsRepository.GetXCLeadType();
      if (response) {
        setLeadTypeList(response.LeadTypeList || []);
        setSelectedType(response.LeadTypeList[0] || null);
      }
    } catch (error) {
      console.log('Error fetching lead type list:', error);
    } finally {
      setIsTypeLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!fromDate || !toDate) {
      CommonToastModel('error', 'Please select a Date Range', 3000);
      return;
    }
    if (!selectedType) {
      CommonToastModel('error', 'Please select a Type', 3000);
      return;
    }
    setIsDashboardLoading(true);
    setIsApiCall(true);
    try {
      setIsDashboardLoading(true);
      const todayISO = getTodayISO();
      const fyStartISO = getFinancialYearStartISO();

      const fr_dt =
        selectedPeriod === 'MTD'
          ? ''
          : selectedPeriod === 'YTD'
          ? fyStartISO
          : moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD');

      const to_dt =
        selectedPeriod === 'MTD'
          ? ''
          : selectedPeriod === 'YTD'
          ? todayISO
          : moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD');

      const params: IGetXCLeadDashBoardDataParams = {
        fr_dt,
        to_dt,
        ld_type: selectedType?.LovValue || '',
        period: selectedPeriod,
      };
      const response = await xpLeadsRepository.GetXCLeadDashBoard(params);
      if (
        response &&
        response.LeadDashboardList &&
        response.LeadDashboardList.length > 0
      ) {
        dispatch(setFilter({isOpen: false}));
        setLeadDashboardList(response.LeadDashboardList || []);
        console.log('leadDashboardList', leadDashboardList);
      }
    } catch (error) {
      console.log('Error fetching lead dashboard data:', error);
    } finally {
      setIsDashboardLoading(false);
    }
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'period',
      width: 'full',
      component: (
        <CustomSwitchBox
          defaultTrue={selectedPeriod === 'MTD' ? true : false}
          onPress={() =>
            setSelectedPeriod(selectedPeriod === 'MTD' ? 'YTD' : 'MTD')
          }
          selectedValue={selectedPeriod}
          options={[
            {title: 'MTD', value: 'MTD'},
            {title: 'YTD', value: 'YTD'},
          ]}
        />
      ),
    },
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <CustomDateRangePicker
          label="Date Range"
          selectedFromDate={fromDate}
          selectedToDate={toDate}
          onSelectDateRange={onSelectDateRange}
          isVisible={dateRangeVisible}
          setIsVisible={setDateRangeVisible}
          required={true}
          defaultDateGap={7}
          minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
          maxDate={moment().format('DD-MM-YYYY')}
        />
      ),
    },
    {
      id: 'Lead type',
      width: 'full',
      component: (
        <CustomDropdown
          label="Type"
          dataList={leadTypeList}
          selectedValue={selectedType}
          setSelectedValue={setSelectedType}
          lovValue={'lov_value'}
          requiredStar={true}
          showLoaderContent={isTypeLoading}
          readOnly={isTypeLoading}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={handleSearch}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        iconName="search"
        iconFamily="FontAwesome"
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
      />
    </>
  );

  // Extract data for UI components
  const getTotalJobValue = () => {
    const totalValue = leadDashboardList.find(item =>
      item.Header?.toLowerCase().includes('job value'),
    );
    return totalValue?.Value || 0;
  };

  // Helper function to get icon based on header text
  const getIconForHeader = (header: string): string => {
    const lowerHeader = header.toLowerCase();
    if (lowerHeader.includes('appt') || lowerHeader.includes('fixed')) {
      return 'calendar-outline';
    } else if (
      lowerHeader.includes('appointment') ||
      lowerHeader.includes('accepted')
    ) {
      return 'checkmark-circle-outline';
    } else if (
      lowerHeader.includes('quotation') ||
      lowerHeader.includes('given')
    ) {
      return 'document-text-outline';
    } else if (lowerHeader.includes('won')) {
      return 'trophy-outline';
    } else if (lowerHeader.includes('painter')) {
      return 'people-outline';
    } else {
      return 'stats-chart-outline';
    }
  };

  const getKPIData = () => {
    // Define the four colors to cycle through
    const colorPalette = [
      Colors.primary_shades_bg_2,
      Colors.GreenColor,
      Colors.color_yellow,
      Colors.color_purple,
    ];

    // Filter out 'job value' items and create dynamic KPI map
    const kpiItems = leadDashboardList.filter(
      item => !item.Header?.toLowerCase().includes('job value'),
    );

    const kpiMap: {
      [key: string]: {
        value: number;
        color: string;
        icon: string;
        label: string;
      };
    } = {};

    kpiItems.forEach((item, index) => {
      const header = item.Header || '';
      const normalizedKey = header.toLowerCase().trim();

      // Cycle through colors
      const colorIndex = index % colorPalette.length;
      const color = colorPalette[colorIndex];

      // Get icon based on header
      const icon = getIconForHeader(header);

      kpiMap[normalizedKey] = {
        value: item.Value || 0,
        color: color,
        icon: icon,
        label: header, // Store original header as label
      };
    });

    return kpiMap;
  };

  const getSalesFunnelData = () => {
    const kpiData = getKPIData();
    // Convert KPI map to array format for chart
    return Object.values(kpiData).map(kpi => ({
      label: kpi.label,
      value: kpi.value,
    }));
  };

  // Helper function to get gradient colors based on border color
  const getGradientColors = (borderColor: string): string[] => {
    // Add opacity to create a light tint version
    return [borderColor + '15', Colors.full_white];
  };

  const kpiData = getKPIData();
  const totalJobValue = getTotalJobValue();
  const salesFunnelData = getSalesFunnelData();

  return (
    <>
      <View style={styles.mainContainer}>
        <CustomPageHeader
          headerTitle="XP Lead Dashboard"
          borderRadius={10}
          navigation={navigation}
        />
        <CustomFilters
          filterItems={filterItems}
          actionButtons={actionButtons}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          title="Search Filters"
        />
        {isDashboardLoading ? (
          <CustomShimmerEffect
            count={1}
            height={100}
            customComponent={<CustomDashboardShimmer />}
            width="100%"
            borderRadius={10}
          />
        ) : !isDashboardLoading && leadDashboardList.length > 0 ? (
          <ScrollView
            style={styles.contentContainer}
            contentContainerStyle={{paddingBottom: 50}}>
            {/* Total Job Value - Modern Card */}
            <LinearGradient
              colors={[Colors.primary_tints_bg_8, Colors.full_white]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={styles.totalJobModernCard}>
              <View style={styles.totalJobModernCardContent}>
                <View style={styles.totalJobHeaderRow}>
                  <Text style={styles.totalJobValueLabel}>
                    Total Job Value (INR)
                  </Text>
                  <View style={styles.totalJobChip}>
                    {/* <Ionicons name="arrow-up" size={14} color={Colors.GreenColor} /> */}
                    <Text style={styles.totalJobChipText}>
                      {selectedPeriod}
                    </Text>
                  </View>
                </View>
                <Text style={styles.totalJobValueAmount}>
                  {`${(totalJobValue / 100000).toFixed(2)} Lacs`}
                </Text>
              </View>
            </LinearGradient>

            {/* Toggle Header */}
            <View style={styles.toggleHeaderContainer}>
              <Text style={styles.salesFunnelTitle}>Xp Lead Summary</Text>
              <View style={styles.toggleIconContainer}>
                <Pressable
                  style={styles.toggleIconButton}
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
                  style={styles.toggleIconButton}
                  onPress={() => flipToNewView('chart')}>
                  <Ionicons
                    name={
                      activeView === 'chart'
                        ? 'stats-chart'
                        : 'stats-chart-outline'
                    }
                    size={22}
                    color={
                      activeView === 'chart'
                        ? Colors.primary_shades_bg_5
                        : Colors.color_gray
                    }
                  />
                </Pressable>
              </View>
            </View>

            {/* Animated content: Grid or Chart */}
            {activeView === 'grid' ? (
              <View style={styles.kpiGrid}>
                {Object.entries(kpiData).map(([key, kpi]) => (
                  <LinearGradient
                    key={key}
                    colors={getGradientColors(kpi.color)}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 1}}
                    style={[
                      styles.kpiCardContainer,
                      {borderColor: kpi.color + '20'},
                    ]}>
                    <View style={styles.kpiCardContentBox}>
                      <View
                        style={[
                          styles.kpiAccentStrip,
                          {backgroundColor: kpi.color},
                        ]}
                      />
                      <View style={styles.kpiInner}>
                        <View
                          style={[
                            styles.kpiIconBadge,
                            {
                              backgroundColor: kpi.color + '22',
                              borderColor: kpi.color,
                            },
                          ]}>
                          <Ionicons
                            name={kpi.icon}
                            size={16}
                            color={kpi.color}
                          />
                        </View>
                        <Text style={styles.kpiValue}>{kpi.value}</Text>
                        <Text style={styles.kpiLabel}>{kpi.label}</Text>
                      </View>
                    </View>
                  </LinearGradient>
                ))}
              </View>
            ) : (
              <View style={styles.salesFunnelContainer}>
                <Animated.View
                  style={[
                    styles.salesFunnelCard,
                    {
                      transform: [
                        {perspective: 1000},
                        {
                          rotateY: flipAnimation.interpolate({
                            inputRange: [0, 1],
                            outputRange: ['0deg', '360deg'],
                          }),
                        },
                      ],
                    },
                  ]}>
                  <VerticalBarChart data={salesFunnelData} />
                </Animated.View>
              </View>
            )}

            {/* End Toggle Section */}
          </ScrollView>
        ) : !isDashboardLoading && leadDashboardList.length === 0 ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <NoDataFound isApiCall={isApiCall} content="No data found" />
          </View>
        ) : null}
      </View>
      <CustomFooter
        title="View Details"
        onPress={() =>
          navigation.push('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.XpLeadList,
          })
        }
        icon="arrow-redo-outline"
      />
    </>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  contentContainer: {
    padding: 16,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalJobModernCard: {
    marginBottom: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_6,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  totalJobModernCardContent: {
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  totalJobHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalJobValueContent: {
    alignItems: 'center',
  },
  totalJobValueLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    marginBottom: 8,
  },
  totalJobValueAmount: {
    fontSize: 20,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
  },
  totalJobChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.greenLightBackgroundColor,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.GreenColor + '40',
    gap: 4,
  },
  totalJobChipText: {
    fontSize: 12,
    color: Colors.GreenColor,
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.GreenColor,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  kpiCard: {
    width: '48%',
    marginBottom: 12,
    padding: 16,
    borderWidth: 1.5,
  },
  kpiCardContainer: {
    width: '48%',
    marginBottom: 12,
    borderWidth: 1.5,
    borderRadius: 10,
    backgroundColor: Colors.full_white,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 6,
    position: 'relative',
  },
  kpiCardContentBox: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  kpiAccentStrip: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  kpiInner: {
    paddingLeft: 6,
  },
  kpiIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginBottom: 6,
  },
  kpiCardContent: {
    alignItems: 'flex-start',
  },
  kpiIcon: {
    marginBottom: 8,
  },
  kpiValue: {
    fontSize: 18,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
    marginBottom: 2,
  },
  kpiLabel: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    textAlign: 'left',
  },
  salesFunnelCard: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  salesFunnelContainer: {
    paddingTop: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_tints_bg_8,
    backgroundColor: Colors.full_white,
    shadowColor: Colors.color_gray,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.08,
    shadowRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 4,
  },
  toggleIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleIconButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  salesFunnelTitle: {
    fontSize: 14,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
  },
  periodDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  periodText: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 4,
  },
  listContainer: {
    padding: 10,
  },
});

export default LeadDashboard;
