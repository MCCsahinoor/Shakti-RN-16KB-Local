import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, ScrollView} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {GetDashboardSalesProductLevelUseCase} from '../../../domain/useCases/PrimarySalesDetails/GetDashboardSalesProductLevel.UseCase';
import {PrimarySalesDetailsRepository} from '../../../infrastructure/repositories/PrimarySalesDetails/PrimarySalesDetailsRepository';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {Colors} from '../../theme/theme';
import {I_Get_Dashboard_Sales_Product_Level_Request} from '../../../domain/repositories/IPrimarySalesDetails';
import {styles} from './Style';
import CustomCards from '../../components/CustomCards';
import Icon from 'react-native-vector-icons/FontAwesome5';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import PrimarySalesProductsShimmer from './PrimarySalesProductsShimmer';
import {isRetailerUserGroup} from '../../utils/userGroupUtils';
import NoDataFound from '../../components/NoDataFound';

type Product = {
  dlr_code: string;
  chld_code: string;
  oec_desc: string;
  oeb_desc: string;
  ly_vol: number;
  ty_vol: number;
  gr_vol: number;
  ly_val: number;
  ty_val: number;
  gr_val: number;
  asOn: string;
  asOnT: string;
};

type GroupedProducts = {
  [category: string]: Product[];
};

const PrimarySalesProducts = ({navigation, route}: any) => {
  const {
    selectedAccount,
    asOnDate,
    toDate,
    selectedValue,
    selectedType,
    userGroupCode,
  } = route?.params ?? {};

  const [isLoading, setIsLoading] = useState(true);
  const [groupedData, setGroupedData] = useState<GroupedProducts>({});

  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const getProductDetailsUseCase = new GetDashboardSalesProductLevelUseCase(
    new PrimarySalesDetailsRepository(),
  );

  const groupBy = (
    array: Product[] = [],
    key: keyof Product,
  ): GroupedProducts => {
    return array.reduce((result: GroupedProducts, currentItem: Product) => {
      const groupKey = currentItem[key];
      if (!result[groupKey]) {
        result[groupKey] = [];
      }
      result[groupKey].push(currentItem);
      return result;
    }, {});
  };

  const GetProductDetails = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;

      const params: I_Get_Dashboard_Sales_Product_Level_Request = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount.RTLR_CODE,
        asOnDate,
        toDate,
        type: selectedValue.value,
        indicator: selectedType.lov_code,
      };
      console.log('API Params:', params);
      const response = await getProductDetailsUseCase.execute(params);
      console.log('API Response:', response);
      if (response?.data?.length > 0) {
        const grouped = groupBy(response.data, 'oec_desc');
        setGroupedData(grouped);
      }
    } catch (error) {
      console.log('Dashboard sales error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      GetProductDetails();
    }, []),
  );

  const shouldHideValueRow = !isRetailerUserGroup(userGroupCode);

  return (
    <View style={styles.container}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Sales Products'}
        height={100}
      />

      <ScrollView
        style={{flex: 1}}
        contentContainerStyle={{paddingHorizontal: 12}}>
        {isLoading ? (
          <PrimarySalesProductsShimmer />
        ) : (
          <>
            <View style={styles.headerContainer}>
              {selectedValue?.value === 'PERIOD' && (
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
                  {selectedType?.lov_value
                    ? ` | ${selectedType.lov_value}`
                    : ''}
                </Text>
              </View>
            </View>
            {groupedData && Object.keys(groupedData).length > 0 ? (
              <>
                {Object.keys(groupedData).map((category: string) => (
                  <View key={category} style={styles.groupSection}>
                    <LinearGradient
                      colors={[Colors.GreenColor, Colors.color_dark_green]}
                      style={styles.groupHeaderBar}>
                      <Text style={styles.groupHeaderText}>{category}</Text>
                    </LinearGradient>

                    {groupedData[category].map((item: Product, idx: number) => (
                      <View key={item.oeb_desc + idx} style={{marginBottom: 6}}>
                        <CustomCards>
                          <View style={styles.brandCard}>
                            <Text style={styles.brandHeader}>
                              {item.oeb_desc}
                            </Text>

                            <View style={styles.tableHeaderRow}>
                              <Text style={styles.tableHeaderSpacer}></Text>
                              <Text style={styles.tableHeaderCell}>LY</Text>
                              <Text style={styles.tableHeaderCell}>TY</Text>
                              <Text style={styles.tableHeaderCell}>Growth</Text>
                            </View>

                            {shouldHideValueRow && (
                              <View style={styles.dataRowSingle}>
                                <Text style={styles.dataLabelSingle}>
                                  Value (In Lacs)
                                </Text>
                                <Text style={styles.dataValueLarge}>
                                  {item.ly_val.toFixed(2)}
                                </Text>
                                <Text style={styles.dataValueLarge}>
                                  {item.ty_val.toFixed(2)}
                                </Text>
                                <Text
                                  style={[
                                    styles.dataGrowthLarge,
                                    item.gr_val >= 0
                                      ? styles.positive
                                      : styles.negative,
                                  ]}>
                                  {item.gr_val.toFixed(2)}%
                                </Text>
                              </View>
                            )}

                            <View style={styles.dataRowSingle}>
                              <Text style={styles.dataLabelSingle}>
                                Volume (In Conv.KL)
                              </Text>
                              <Text style={styles.dataValueLarge}>
                                {item.ly_vol.toFixed(2)}
                              </Text>
                              <Text style={styles.dataValueLarge}>
                                {item.ty_vol.toFixed(2)}
                              </Text>
                              <Text
                                style={[
                                  styles.dataGrowthLarge,
                                  item.gr_vol >= 0
                                    ? styles.positive
                                    : styles.negative,
                                ]}>
                                {item.gr_vol.toFixed(2)}%
                              </Text>
                            </View>
                          </View>
                        </CustomCards>
                      </View>
                    ))}
                  </View>
                ))}
              </>
            ) : (
              <NoDataFound isApiCall={true} />
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default PrimarySalesProducts;
