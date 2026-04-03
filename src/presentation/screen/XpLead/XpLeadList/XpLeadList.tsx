import { View, StyleSheet, Text, Platform } from 'react-native';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useEffect, useState, useCallback} from 'react';
import moment from 'moment';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import {Colors, Fonts} from '../../../theme/theme';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {XpLeadsRepository} from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {XpLeadListItem as XpLeadListItemType} from '../../../../domain/entities/XpLeadEntry/XpLeadList.entities';
import XpLeadListItem from './Components/XpLeadListItem';
import XpLeadListShimmer from './Components/XpLeadListShimmer';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useFocusEffect} from '@react-navigation/native';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import React from 'react';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomRadioButton from './Components/CustomRadioButton';

const XpLeadList = ({navigation}: any) => {
  const [fromDate, setFromDate] = useState(
    moment().subtract(7, 'days').format('DD-MM-YYYY'),
  );
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'N' | 'Y'>('N');
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [leadList, setLeadList] = useState<XpLeadListItemType[]>([]);
  const xpLeadsRepository = new XpLeadsRepository();
  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };
  const [leadType, setLeadType] = useState('ALL');

  const {userDetails, fetchUserDetails} = useUserDetails();
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    leadList,
    [
      'LeadId',
      'ContactName',
      'ContactAddress',
      'PainterName',
      'LeadStatus',
      'QuotationStatus',
    ],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      if (fromDate && toDate) {
        getLeadList();
      }
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        resetSearch();
        resetLoadMore();
      };
    }, [fromDate, toDate]),
  );

  // Reset tab to default whenever radio changes
  useEffect(() => {
    setSelectedTab('N');
  }, [leadType]);

  // Trigger data fetch when tab changes
  useEffect(() => {
    if (fromDate && toDate) {
      resetSearch();
      resetLoadMore();
      getLeadList();
    }
  }, [selectedTab]);
  const handleReset = () => {
    setFromDate(moment().subtract(7, 'days').format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setKeyword('');
  };
  const handleAPISearch = async () => {
    if (!fromDate || !toDate) {
      CommonToastModel('error', 'Please select a Date Range', 3000);
      return;
    }
    resetSearch();
    resetLoadMore();
    getLeadList();
  };
  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };
  const getLeadList = async () => {
    try {
      if (!userDetails?.default_dlr_code) {
        await fetchUserDetails();
        return;
      }
      setIsLoading(true);
      setIsApiCall(true);
      setLeadList([]);
      const response = await xpLeadsRepository.LeadGetList({
        DealerCode: userDetails.default_dlr_code,
        SearchLeadType: selectedTab,
        Frmdate: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        Todate: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        lead_source: leadType,
        SearchKey: keyword,
      });

      if (response.Items.length > 0) {
        setLeadList(response.Items);
      } else {
        setLeadList([]);
      }
    } catch (error: any) {
      setLeadList([]);
      CommonToastModel(
        'error',
        error.message || 'Failed to fetch lead list',
        3000,
      );
    } finally {
      setIsLoading(false);
    }
  };
  const filterItems: IFilterItem[] = [
    {
      id: 'dateRange',
      width: 'full',
      component: (
        <View>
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

          {/* Radio Buttons */}
          <View
            style={{
              marginTop: Platform.OS === 'ios' ? 5 : 2,
              flexDirection: 'row',
              gap: 16,
              display: 'flex',
              justifyContent: 'space-between',
            }}>
            <View>
              <Text
                style={{
                  fontSize: 11,
                  marginTop: 10,
                  left: 3,
                  marginBottom: 6,
                  color: Colors.primary_shades_bg_5,
                  fontFamily: Fonts.PoppinsSemiBold,
                }}>
                Lead Type:
              </Text>
            </View>
            <View
              style={{
                marginTop: 2,
                flexDirection: 'row',
                gap: 19,
                right: 3,
              }}>
              <CustomRadioButton
                label="All"
                value="ALL"
                selectedValue={leadType}
                onChange={setLeadType}
              />
              <CustomRadioButton
                label="ADV "
                value="ADV-LEAD"
                selectedValue={leadType}
                onChange={setLeadType}
              />
              <CustomRadioButton
                label="Dealer QR"
                value="DEALER-QR"
                selectedValue={leadType}
                onChange={setLeadType}
              />
            </View>
          </View>
        </View>
      ),
    },
    {
      id: 'keyword',
      width: 'full',
      component: (
        <CustomInputField
          requiredStar={false}
          isFloatingLabel={false}
          label="Search By Keyword"
          value={keyword}
          onChangeText={setKeyword}
        />
      ),
    },
  ];
  const handleCall = async (lead: XpLeadListItemType) => {
    if (!lead.PainterMobile || !lead.LeadId || !lead.LeadGuid) {
      CommonToastModel(
        'error',
        'Painter Mobile, Lead ID, and Lead GUID are required',
        3000,
      );
      return;
    }
    try {
      const response = await xpLeadsRepository.MakeLeadCallToPainterAPI({
        to_mobile: lead.PainterMobile,
        lead_id: lead.LeadId,
        lead_guid: lead.LeadGuid,
      });

      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel('success', response.Msg || 'Call made successfully');
        } else {
          CommonToastModel('error', response.Msg || 'Failed to make call');
        }
      } else {
        CommonToastModel('error', response.Msg || 'Failed to make call');
      }
    } catch (error) {
      console.log('Error making call:', error);
      CommonToastModel('error', 'Failed to make call');
    }
  };
  const handleNavigateToQuotation = (item: XpLeadListItemType) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.XpLeadQuotANDOrderList,
      params: {leadInfo: item},
    });
  };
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
        onPress={handleAPISearch}
        paddingVertical={8}
        paddingHorizontal={24}
        fontSize={14}
        disabled={isLoading}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );
  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'XP Lead List'}
        borderRadius={10}
      />

      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        onSearch={handleLocalSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        searchValue={searchQuery}
      />
      <View style={styles.tabContainer}>
        {loadMoreData.length > 0 && (
          <CustomSwitchBox
            options={[
              {title: 'Ongoing', value: 'N'},
              {title: 'Completed', value: 'Y'},
            ]}
            selectedValue={selectedTab}
            onPress={(value: string) => setSelectedTab(value as 'N' | 'Y')}
            boxheight={36}
            fontSize={13}
            elevation={1}
          />
        )}
      </View>

      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={2}
            customComponent={<XpLeadListShimmer />}
            height={300}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <XpLeadListItem
              item={item}
              onCall={handleCall}
              onNavigateToQuotation={handleNavigateToQuotation}
            />
          )}
          keyExtractor={(item, index) => item?.LeadId || String(index)}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          isApiCall={isApiCall}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerComponent={<XpLeadListShimmer />}
          shimmerHeight={300}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
        />
      )}
      <CustomFabButton
        name="plus"
        onPress={() =>
          navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.XpLeadEntry,
          })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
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

export default XpLeadList;
