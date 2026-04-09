import {StyleSheet, View} from 'react-native';
import {useCallback, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../store';
import {GetSiteMappingDealerApprovalData} from '../../../domain/entities/SiteMaterialApproval/GetSiteMappingDealerApprovalData';
import {useSearchAndLoadMore} from '../../hooks/useSearchAndLoadMore';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {SiteMaterialApprovalRepository} from '../../../infrastructure/repositories/SiteMaterialApproval/SiteMaterialApprovalRepository';
import {GetSiteMappingDealerApprovalListUseCase} from '../../../domain/useCases/SiteMaterialApproval/GetSiteMappingDealerApprovalList.UseCase';
import {UpdateStiteMaterialValApproveRejectUseCase} from '../../../domain/useCases/SiteMaterialApproval/UpdateStiteMaterialValApproveReject.UseCase';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import CustomFlatList from '../../components/CustomFlatList';
import SiteMaterialApprovalCard from './Component/SiteMaterialApprovalCard';
import {
  I_Get_Site_Mapping_Dealer_Approval_List_Request,
  I_Update_Stite_Material_Val_Approve_Reject_Request,
} from '../../../domain/repositories/ISiteMaterialApprovalRepository';
import {showAlertWithCallbacks} from '../../store/reducers/alertSlice';
import {Colors} from '../../theme/theme';
import NoDataFound from '../../components/NoDataFound';
import SiteMaterialApprovalShimmerCard from './Component/SiteMaterialApprovalCardShimmer';
import {GetMappingValueApprovalLovDtlsUseCase} from '../../../domain/useCases/SiteMaterialApproval/GetMappingValueApprovalLovDtls.UseCase';
import {GetMappingValueApprovalLovDtlsDataProps} from '../../../domain/entities/SiteMaterialApproval/GetMappingValueApprovalLovDtlsData';
import CustomButton from '../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import CustomFilters, {IFilterItem} from '../../components/CustomFilters';
import {toggleFilter} from '../../store/reducers/filterSlice';
import CustomPageHeader from '../../components/Header/CustomPageHeader';

const SiteMaterialApproval = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [actionFlag, setActionFlag] = useState<'approve' | 'reject' | null>(
    null,
  );
  const [selectedItem, setSelectedItem] =
    useState<GetSiteMappingDealerApprovalData | null>(null);
  const [siteMappingDealerApprovalList, setSiteMappingDealerApprovalList] =
    useState<GetSiteMappingDealerApprovalData[]>([]);
  const [isStatusLoading, setIStatusLoading] = useState(false);
  const [statusList, setStatusList] = useState<
    GetMappingValueApprovalLovDtlsDataProps[]
  >([]);
  const [selectedStatus, setSelectedStatus] =
    useState<GetMappingValueApprovalLovDtlsDataProps | null>(null);

  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const siteMaterialApprovalRepository = new SiteMaterialApprovalRepository();
  const siteMaterialApprovalUseCase =
    new GetSiteMappingDealerApprovalListUseCase(siteMaterialApprovalRepository);
  const updateStiteMaterialValApproveRejectUseCase =
    new UpdateStiteMaterialValApproveRejectUseCase(
      siteMaterialApprovalRepository,
    );
  const getMappingValueApprovalLovDtlsUseCase =
    new GetMappingValueApprovalLovDtlsUseCase(siteMaterialApprovalRepository);
  const {isOpen} = useSelector((state: RootState) => state.filter);

  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    siteMappingDealerApprovalList,
    ['sm_id', 'sm_lead_id'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      fetchStatusList();
      fetchSiteMappingDealerApprovalList();
      return () => {
        setIsApiCall(false);
        setSiteMappingDealerApprovalList([]);
        resetLoadMore();
      };
    }, []),
  );

  const fetchStatusList = async () => {
    try {
      setIStatusLoading(true);
      const user = await getUserDetailsUseCase.execute();
      if (!user) return;

      const res = await getMappingValueApprovalLovDtlsUseCase.execute();
      const rawStatuses = res.data || [];

      const statuses = rawStatuses.map((item: any) => ({
        ...item,
        lov_code: item.LovCode || item.lov_code,
        lov_value: item.LovValue || item.lov_value,
      }));

      setStatusList(statuses);
    } catch (error) {
      console.error('Error fetching status list', error);
    } finally {
      setIStatusLoading(false);
    }
  };

  const fetchSiteMappingDealerApprovalList = async () => {
    try {
      setIsLoading(true);
      const data: I_Get_Site_Mapping_Dealer_Approval_List_Request = {
        status: selectedStatus?.lov_code || '',
      };
      const res = await siteMaterialApprovalUseCase.execute(data);
      const sortedData = sortApprovalList(res.data || []);

      setSiteMappingDealerApprovalList(sortedData);

      if ((res.data || []).length === 0) {
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch data from server', 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const submitAcceptReject = async (flag: 'approve' | 'reject') => {
    if (!selectedItem) return;
    try {
      const data: I_Update_Stite_Material_Val_Approve_Reject_Request = {
        approveYN: flag === 'approve' ? 'Y' : 'N',
        siteId: selectedItem.SmId || 0,
        siteMaterialId: selectedItem.SmvId || 0,
      };
      const res = await updateStiteMaterialValApproveRejectUseCase.execute(
        data,
      );
      if (res.ValidUserYN === 'Y') {
        CommonToastModel('success', res.Msg, 5000);
        setSiteMappingDealerApprovalList([]);
        resetLoadMore();
        fetchSiteMappingDealerApprovalList();
      } else {
        CommonToastModel('error', res.Msg, 5000);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    }
  };

  const openActionSheet = (
    action: 'approve' | 'reject',
    item: GetSiteMappingDealerApprovalData,
  ) => {
    setActionFlag(action);
    setSelectedItem(item);

    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Site material Approval Confirmation',
        subHeaderText: `Are you sure you want to ${action} this Site Material?`,
        confirmActionButtonText: 'Yes, Submit!',
        skipButtonText: 'Close',
        iconName: 'alert',
        allowSkip: true,
        onConfirm: () => {
          submitAcceptReject(action);
        },
      }) as any,
    );
  };
  const sortApprovalList = (data: GetSiteMappingDealerApprovalData[]) => {
    return [...data].sort((a, b) => {
      const getOrder = (status: string | null | undefined) => {
        switch ((status || '').toLowerCase()) {
          case 'pending':
            return 0;
          case 'approved':
            return 1;
          case 'rejected':
            return 2;
          default:
            return 3;
        }
      };

      return getOrder(a.ApproveYn) - getOrder(b.ApproveYn);
    });
  };

  const handleSearch = () => {
    fetchSiteMappingDealerApprovalList();
  };

  const handleReset = () => {
    setSelectedStatus(null);
    resetLoadMore();
    fetchSiteMappingDealerApprovalList();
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
  const filterItems: IFilterItem[] = [
    {
      id: 'status',
      width: 'full',
      component: (
        <CustomDropdown
          label="Status"
          dataList={statusList}
          selectedValue={selectedStatus}
          setSelectedValue={setSelectedStatus}
          lovValue="lov_code"
          showLoaderContent={isStatusLoading}
          readOnly={isStatusLoading}
        />
      ),
    },
  ];

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Site Material Approval'}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{marginHorizontal: 14, marginTop: 10}}>
          <CustomShimmerEffect
            count={8}
            customComponent={<SiteMaterialApprovalShimmerCard />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : siteMappingDealerApprovalList.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 250,
          }}>
          <NoDataFound isApiCall={true} />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <SiteMaterialApprovalCard
              key={item.SmId + String(item.SmvVal)}
              item={item}
              openActionSheet={openActionSheet}
            />
          )}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<SiteMaterialApprovalShimmerCard />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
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
    paddingTop: 16,
    paddingBottom: 10,
  },
});

export default SiteMaterialApproval;
