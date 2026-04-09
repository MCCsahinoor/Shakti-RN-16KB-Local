import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { GetInfluencerSiteApprovalListUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/GetInfluencerSiteApprovalListUseCase';
import { InfluencerSiteApprovalRepository } from '../../../../infrastructure/repositories/InfluencerSiteApproval/InfluencerSiteApprovalRepository';
import {
  IInfluencerSiteApprovalParams,
  IInfluencerSiteApprovalStatusUpdateParams,
} from '../../../../domain/repositories/IInfluencerSiteApprovalRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { useFocusEffect } from '@react-navigation/native';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { Colors } from '../../../theme/theme';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { InfluencerSiteApprovalItem } from '../../../../domain/entities/InfluencerSiteApproval/InfluencerSiteApprovalResponse.entities';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import InfluencerSiteApprovalItemComponent from './Components/InfluencerSiteApprovalItem';
import InfluencerSiteApprovalItemShimmer from './Components/InfluencerSiteApprovalItemShimmer';
import CustomRemarksModal from './Components/CustomRemarksModal';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { InfluencerSiteApprovalStatusUpdateUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/InfluencerSiteApprovalStatusUpdateUseCase';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import CustomSubmitModal from '../../../components/CustomSubmitModal';

const InfluencerSiteApproval = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [influencerSiteApprovalList, setInfluencerSiteApprovalList] = useState<
    InfluencerSiteApprovalItem[]
  >([]);
  const [statusList, setStatusList] = useState<any[]>([
    {
      lovCode: 'Pending',
      lovDesc: 'Pending',
    },
    {
      lovCode: 'Approved',
      lovDesc: 'Approved',
    },
    {
      lovCode: 'Rejected',
      lovDesc: 'Rejected',
    },
  ]);
  const [selectedStatus, setSelectedStatus] = useState<any>(null);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const influencerSiteApprovalListUseCase =
    new GetInfluencerSiteApprovalListUseCase(
      new InfluencerSiteApprovalRepository(),
    );
  const approveRejectInfluencerSiteApprovalListUseCase =
    new InfluencerSiteApprovalStatusUpdateUseCase(
      new InfluencerSiteApprovalRepository(),
    );
  const [isApiCall, setIsApiCall] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [currentItem, setCurrentItem] =
    useState<InfluencerSiteApprovalItem | null>(null);
  const [currentStatus, setCurrentStatus] = useState<string>('');
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    influencerSiteApprovalList,
    ['SmId', 'InfluencerName', 'SiteName', 'Status'],
    { itemsPerPage: 5, initialPage: 1 },
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setShowRemarksModal(false);
        setRemarks('');
        setCurrentItem(null);
        setCurrentStatus('');
        setSelectedStatus(null);
        setIsSubmitting(false);
        setInfluencerSiteApprovalList([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const getInfluencerSiteApprovalList = async () => {
    try {
      if (!selectedStatus) {
        CommonToastModel('error', 'Please select status', 3000);
        return;
      }
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return false;
      }
      const params: IInfluencerSiteApprovalParams = {
        dlr_code: userDetails.default_dlr_code,
        Status: selectedStatus?.lovCode || '',
        searchKey: '',
      };
      const response = await influencerSiteApprovalListUseCase.execute(params);
      if (response.InfluencerSiteApprovalList.length > 0) {
        setInfluencerSiteApprovalList(response.InfluencerSiteApprovalList);
      } else {
        setInfluencerSiteApprovalList([]);
      }
      resetLoadMore();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedStatus(null);
    setInfluencerSiteApprovalList([]);
    setIsApiCall(false);
    resetLoadMore();
    resetSearch();
    setShowRemarksModal(false);
    setRemarks('');
    setCurrentItem(null);
    setCurrentStatus('');
    setIsSubmitting(false);
    setSelectedStatus(null);
  };

  const handleSearch = () => {
    getInfluencerSiteApprovalList();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleApproveReject = (
    item: InfluencerSiteApprovalItem,
    status: string,
  ) => {
    if (status === 'R') {
      // For reject, show remarks modal
      setCurrentItem(item);
      setCurrentStatus(status);
      setShowRemarksModal(true);
    } else {
      // For approve, show confirmation alert
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: `Influencer Site`,
          subHeaderText: 'Are you sure you want to approve?',
          confirmActionButtonText: 'YES',
          skipButtonText: 'NO',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            handleApproveRejectInfluencerSiteApprovalList(item, status);
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    }
  };

  const handleRemarksSubmit = () => {
    if (!remarks.trim()) {
      CommonToastModel('error', 'Please enter remarks for rejection', 3000);
      return;
    }
    setShowRemarksModal(false);
    if (currentItem) {
      dispatch(
        showAlertWithCallbacks({
          isVisible: true,
          headerText: 'Influencer Site',
          subHeaderText: 'Are you sure you want to reject?',
          confirmActionButtonText: 'YES',
          skipButtonText: 'NO',
          allowSkip: true,
          iconName: 'alert',
          onConfirm: () => {
            handleApproveRejectInfluencerSiteApprovalList(
              currentItem,
              currentStatus,
              remarks,
            );
          },
          onSkip: () => {
            dispatch(hideAlert());
          },
        }) as any,
      );
    }
    setRemarks('');
    setCurrentItem(null);
    setCurrentStatus('');
  };

  const handleRemarksCancel = () => {
    setShowRemarksModal(false);
    setRemarks('');
    setCurrentItem(null);
    setCurrentStatus('');
  };

  const handleApproveRejectInfluencerSiteApprovalList = async (
    item: InfluencerSiteApprovalItem,
    status: string,
    remarks: string = '',
  ) => {
    try {
      setIsSubmitting(true);
      const params: IInfluencerSiteApprovalStatusUpdateParams = {
        SmId: item.SmId.toString(),
        AprvStatus: status,
        AprvRemarks: remarks,
      };
      console.log('params:', params);
      const response =
        await approveRejectInfluencerSiteApprovalListUseCase.execute(params);
      if (response.ValidUserYN === 'Y') {
        if (response.NoOfRecord > 0) {
          CommonToastModel(
            'success',
            response.Msg ||
            `Influencer site ${status === 'A' ? 'approved' : 'rejected'
            } successfully`,
            3000,
          );
          getInfluencerSiteApprovalList();
        } else {
          CommonToastModel(
            'error',
            response.Msg ||
            `Failed to ${status === 'A' ? 'approve' : 'reject'
            } influencer site`,
            2000,
          );
        }
      } else {
        CommonToastModel('error', response.Msg || 'Invalid user', 2000);
      }
      setIsSubmitting(false);
      dispatch(hideAlert());
    } catch (error) {
      console.log(error);
    } finally {
      setIsSubmitting(false);
      dispatch(hideAlert());
    }
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'Status',
      width: 'full',
      component: (
        <CustomDropdown
          label="Status"
          dataList={statusList}
          selectedValue={selectedStatus}
          setSelectedValue={setSelectedStatus}
          lovValue={'lovDesc'}
          requiredStar={true}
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
        headerTitle={'Influencer Site Approval'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        showOnlyLocalSearch={false}
        disableLocalSearch={influencerSiteApprovalList.length === 0}
        onSearch={handleLocalSearch}
        searchValue={searchQuery}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{ marginHorizontal: 10, marginTop: 10 }}>
          <CustomShimmerEffect
            count={3}
            customComponent={<InfluencerSiteApprovalItemShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <InfluencerSiteApprovalItemComponent
              item={item}
              onApproveReject={handleApproveReject}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          shimmerComponent={<InfluencerSiteApprovalItemShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
        />
      )}
      <CustomRemarksModal
        visible={showRemarksModal}
        value={remarks}
        onChangeText={setRemarks}
        onCancel={handleRemarksCancel}
        onSubmit={handleRemarksSubmit}
        isRequired={true}
      />
      <CustomSubmitModal
        visible={isSubmitting}
        onRequestClose={() => setIsSubmitting(false)}
        title="Influencer Site"
        subtitle="Please wait while we process your influencer site approval/rejection request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    padding: 10,
  },
});

export default InfluencerSiteApproval;
