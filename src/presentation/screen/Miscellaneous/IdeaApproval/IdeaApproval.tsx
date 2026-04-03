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
import { IdeaApprovalDtlsUseCase } from '../../../../domain/useCases/IdeaApproval/IdeaApprovalDtlsUseCase';
import { I_Get_Idea_Approval_Dtls_Request } from '../../../../domain/repositories/IMiscellaneousRepository';
import { AppDispatch } from '../../../store';
import { RootState } from '../../../store/rootReducer';
import { hideAlert } from '../../../store/reducers/alertSlice';
import IdeaReject from './Components/IdeaApproveReject';
import IdeaApprovalCard from './Components/IdeaApprovalCard';
import IdeaApprovalShimmer from './Components/IdeaApprovalShimmer';
import React from 'react';
import { IdeaApprovalResponse } from '../../../../domain/entities/Miscellaneous/IdeaApproval/IdeaApprovalResponse.entities';
import { IdeaApprovalItem } from '../../../../domain/entities/Miscellaneous/IdeaApproval/IdeaApprovalItem.entities';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { UrbanSiteApprovalDtlsUseCase } from '../../../../domain/useCases/UrbanSiteApproval/UrbanSiteApprovalDtlsUseCase';
import { XpLeadsRepository } from '../../../../infrastructure/repositories/XpLeads/XpLeadsRepository';

const IdeaApproval = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [ideaApprovalList, setIdeaApprovalList] = useState<
    IdeaApprovalItem[]
  >([]);
  const [allData, setAllData] = useState<IdeaApprovalResponse | null>(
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
  const ideaApprovalDtlsUseCase = new IdeaApprovalDtlsUseCase(
    miscellaneousRepository,
  );
  const urbanSiteApprovalDtlsUseCase = new UrbanSiteApprovalDtlsUseCase(
    miscellaneousRepository,
  );
  const xpLeadsRepository = new XpLeadsRepository();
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
    ideaApprovalList,
    ['CliAutoId', 'NameOfProjectSite'],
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
      fetchIdeaApprovalDtls();
      return () => {
        setIsApiCall(false);
        setIdeaApprovalList([]);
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
      let dataToDisplay: IdeaApprovalItem[] = [];
      if (type === 'pending') {
        dataToDisplay = allData.PendingList ?? [];
      } else if (type === 'approved') {
        dataToDisplay = allData.ApprovedList ?? [];
      } else if (type === 'rejected') {
        dataToDisplay = allData.RejectedList ?? [];
      }
      setIdeaApprovalList(dataToDisplay);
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

  const handleCallPress = async (item: IdeaApprovalItem) => {
    const mobile = item.CliMobileNo;
    const leadId = item.CliLeadId;
    const leadGuid = item.CliLeadGuid || '';

    if (!mobile || !leadId) {
      CommonToastModel('error', 'Mobile number or Lead ID not available', 3000);
      return;
    }

    try {
      const response = await xpLeadsRepository.MakeLeadCallToPainterAPI({
        to_mobile: mobile,
        lead_id: leadId,
        lead_guid: leadGuid,
      });

      if (response.ValidUserYN === 'Y' && (response.NoOfRecord ?? 0) > 0) {
        CommonToastModel('success', response.Msg || 'Call initiated', 3000);
      } else {
        CommonToastModel('error', response.Msg || 'Failed to initiate call', 3000);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to initiate call', 3000);
    } finally {
      dispatch(hideAlert());
    }
  };

  const handleModalDismiss = (success?: boolean) => {
    setModalVisible(false);
    setModalData(null);
    if (success) {
      // Refresh the list after successful submission
      CommonToastModel('success', 'Submitted Successfully..', 3000);
      fetchIdeaApprovalDtls();
    }
  };

  const fetchIdeaApprovalDtls = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const params: I_Get_Idea_Approval_Dtls_Request = {
        from_date: moment(fromDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        to_date: moment(toDate, 'DD-MM-YYYY').format('YYYY-MM-DD'),
      };
      const response = await ideaApprovalDtlsUseCase.execute(params);
      console.log('response>>>>>>>>>.', response);

      // Store all data
      setAllData(response);

      // Based on selectedType, set the appropriate list
      let dataToDisplay: IdeaApprovalItem[] = [];
      if (selectedType === 'pending') {
        dataToDisplay = response.PendingList ?? [];
      } else if (selectedType === 'approved') {
        dataToDisplay = response.ApprovedList ?? [];
      } else if (selectedType === 'rejected') {
        dataToDisplay = response.RejectedList ?? [];
      }

      setIdeaApprovalList(dataToDisplay);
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
    fetchIdeaApprovalDtls();
  };

  const handleReset = () => {
    setFromDate(moment().format('DD-MM-YYYY'));
    setToDate(moment().format('DD-MM-YYYY'));
    setSearchQuery('');
    setExpandedItems({});
    resetLoadMore();
    setIsApiCall(false);
    setAllData(null);
    setIdeaApprovalList([]);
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
        headerTitle={'Idea Site Approval'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        disableLocalSearch={ideaApprovalList.length === 0}
        onSearch={handleSearchInput}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        searchValue={searchQuery}
      />
      {isLoading ? (
        <View style={styles.listContainer}>
          <IdeaApprovalShimmer count={1} />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({
            item,
            index,
          }: {
            item: IdeaApprovalItem;
            index: number;
          }) => {
            const isExpanded = expandedItems[index] || false;
            return (
              <IdeaApprovalCard
                item={item}
                index={index}
                isExpanded={isExpanded}
                selectedType={selectedType}
                onToggleRequirement={toggleRequirement}
                onAcceptReject={handleAcceptReject}
                onCall={handleCallPress}
              />
            );
          }}
          keyExtractor={(item, index) => `${item.CliAutoId}_${index}`}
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
          shimmerComponent={<IdeaApprovalShimmer count={1} />}
          shimmerCount={1}
        />
      )}

      {/* Approve/Reject Modal */}
      {modalData && (
        <IdeaReject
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

export default IdeaApproval;