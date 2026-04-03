import { StyleSheet, View } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { Colors } from '../../../theme/theme';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { MiscellaneousRepository } from '../../../../infrastructure/repositories/Miscellaneous/MiscellaneousRepository';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import CustomDateRangePicker from '../../../components/AllInputs/CustomDateRangePicker';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { UrbanSiteApprovalDtlsUseCase } from '../../../../domain/useCases/UrbanSiteApproval/UrbanSiteApprovalDtlsUseCase';
import { I_Get_Urban_Site_Approval_Dtls_Request } from '../../../../domain/repositories/IMiscellaneousRepository';
import { AppDispatch } from '../../../store';
import { RootState } from '../../../store/rootReducer';
import UrbanSiteReject from './Components/UrbanSiteApproveReject';
import UrbanSiteApprovalCard from './Components/UrbanSiteApprovalCard';
import UrbanSiteApprovalShimmer from './Components/UrbanSiteApprovalShimmer';
import React from 'react';
import { UrbanSiteApprovalResponse } from '../../../../domain/entities/Miscellaneous/UrbanSiteApproval/UrbanSiteApprovalResponse.entities';
import { UrbanSiteApprovalItem } from '../../../../domain/entities/Miscellaneous/UrbanSiteApproval/UrbanSiteApprovalItem.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

const UrbanSiteApproval = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [urbanSiteApprovalList, setUrbanSiteApprovalList] = useState<
    UrbanSiteApprovalItem[]
  >([]);
  const [allData, setAllData] = useState<UrbanSiteApprovalResponse | null>(
    null,
  );
  const [fromDate, setFromDate] = useState(moment().format('DD-MM-YYYY'));
  const [toDate, setToDate] = useState(moment().format('DD-MM-YYYY'));
  const [dateRangeVisible, setDateRangeVisible] = useState(false);
  const [expandedItems, setExpandedItems] = useState<{ [key: number]: boolean }>(
    {},
  );
  const [modalVisible, setModalVisible] = useState(false);
  const [modalData, setModalData] = useState<{
    ulmId: number;
    actualProjectValue: number;
    approvRejectType: 'accept' | 'reject';
    turnkeyContYn: string;
  } | null>(null);
  const miscellaneousRepository = new MiscellaneousRepository();
  const urbanSiteApprovalDtlsUseCase = new UrbanSiteApprovalDtlsUseCase(
    miscellaneousRepository,
  );
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    urbanSiteApprovalList,
    ['UlmId', 'RpsNameOfProjectSite'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );
  const [selectedType, setSelectedType] = useState<string>('pending');

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      dispatch(setFilter({ isOpen: true }));
      fetchUrbanSiteApprovalDtls();
      return () => {
        setIsApiCall(false);
        setUrbanSiteApprovalList([]);
        setAllData(null);
        setFromDate(moment().format('DD-MM-YYYY'));
        setToDate(moment().format('DD-MM-YYYY'));
        setDateRangeVisible(false);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const toggleRequirement = (index: number) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const changeHappens = (type: string) => {
    if (allData) {
      let dataToDisplay: UrbanSiteApprovalItem[] = [];
      if (type === 'pending') {
        dataToDisplay = allData.PendingList ?? [];
      } else if (type === 'approved') {
        dataToDisplay = allData.ApprovedList ?? [];
      } else if (type === 'rejected') {
        dataToDisplay = allData.RejectedList ?? [];
      }
      setUrbanSiteApprovalList(dataToDisplay);
      setExpandedItems({});
      setSearchQuery('');
      resetLoadMore();
      setIsLoading(false);
    }
  };

  const handleAcceptReject = (
    action: 'accept' | 'reject',
    ulmId: number,
    projectValue: number,
    turnkeyContYn: string,
  ) => {
    console.log(`${action} site with ID: ${ulmId}, Value: ${projectValue}`);
    setModalData({
      ulmId: ulmId,
      actualProjectValue: projectValue,
      approvRejectType: action,
      turnkeyContYn: turnkeyContYn,
    });
    setModalVisible(true);
  };

  const handleModalDismiss = (success?: boolean) => {
    setModalVisible(false);
    setModalData(null);
    if (success) {
      // Refresh the list after successful submission
      CommonToastModel('success', 'Submitted Successfully..', 3000);
      fetchUrbanSiteApprovalDtls();
    }
  };

  const fetchUrbanSiteApprovalDtls = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const params: I_Get_Urban_Site_Approval_Dtls_Request = {
        from_date: moment(fromDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
        to_date: moment(toDate, 'DD-MM-YYYY').format('DD/MM/YYYY'),
      };
      const response = await urbanSiteApprovalDtlsUseCase.execute(params);
      console.log('response>>>>>>>>>.', response);

      // Store all data
      setAllData(response);

      // Based on selectedType, set the appropriate list
      let dataToDisplay: UrbanSiteApprovalItem[] = [];
      if (selectedType === 'pending') {
        dataToDisplay = response.PendingList ?? [];
      } else if (selectedType === 'approved') {
        dataToDisplay = response.ApprovedList ?? [];
      } else if (selectedType === 'rejected') {
        dataToDisplay = response.RejectedList ?? [];
      }

      setUrbanSiteApprovalList(dataToDisplay);
      setExpandedItems({});
      setSearchQuery('');
      resetLoadMore();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const onSelectDateRange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
  };

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleSearch = () => {
    fetchUrbanSiteApprovalDtls();
  };

  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSearchQuery('');
    setExpandedItems({});
    resetLoadMore();
    setIsApiCall(false);
    setAllData(null);
    setUrbanSiteApprovalList([]);
  };

  const filterItems: IFilterItem[] = useMemo(
    () => [
      {
        id: 'status',
        width: 'full',
        component: (
          <CustomSwitchBox
            defaultTrue={false}
            onPress={(value: string) => {
              setIsLoading(true);
              setSelectedType(value);
              changeHappens(value);
            }}
            boxheight={30}
            fontSize={12}
            disabled={false}
            options={[
              { title: 'Pending', value: 'pending' },
              { title: 'Approved', value: 'approved' },
              { title: 'Rejected', value: 'rejected' },
            ]}
            selectedValue={selectedType}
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
            defaultDateGap={7}
            required={true}
            minDate={moment().subtract(1, 'year').format('DD-MM-YYYY')}
            maxDate={moment().format('DD-MM-YYYY')}
          />
        ),
      },
    ],
    [selectedType, fromDate, toDate, isLoading, dateRangeVisible],
  );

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
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Urban Site Approval'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        disableLocalSearch={urbanSiteApprovalList.length === 0}
        onSearch={handleSearchInput}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        searchValue={searchQuery}
      />
      {isLoading ? (
        <View style={styles.listContainer}>
          <UrbanSiteApprovalShimmer count={1} />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({
            item,
            index,
          }: {
            item: UrbanSiteApprovalItem;
            index: number;
          }) => {
            const isExpanded = expandedItems[index] || false;
            return (
              <UrbanSiteApprovalCard
                item={item}
                index={index}
                isExpanded={isExpanded}
                selectedType={selectedType}
                onToggleRequirement={toggleRequirement}
                onAcceptReject={handleAcceptReject}
              />
            );
          }}
          keyExtractor={(item, index) => `${item.UlmId}_${index}`}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerComponent={<UrbanSiteApprovalShimmer count={1} />}
          shimmerCount={1}
        />
      )}

      {/* Approve/Reject Modal */}
      {modalData && (
        <UrbanSiteReject
          visible={modalVisible}
          onDismiss={handleModalDismiss}
          ulmId={modalData.ulmId}
          actualProjectValue={modalData.actualProjectValue}
          approvRejectType={modalData.approvRejectType}
          turnkeyContYn={modalData.turnkeyContYn}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
});

export default UrbanSiteApproval;
