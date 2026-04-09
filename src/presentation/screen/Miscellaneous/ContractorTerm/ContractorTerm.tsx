import {StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import {useCallback, useState} from 'react';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {GetLOVData} from '../../../../domain/entities/Miscellaneous/ContractorTerm/GetLov/GetLOVData';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {
  I_Get_Payment_Term_List_Vr,
  I_Status_Update_Request,
} from '../../../../domain/repositories/IMiscellaneousRepository';
import {MiscellaneousRepository} from '../../../../infrastructure/repositories/Miscellaneous/MiscellaneousRepository';
import {GetLOVUseCase} from '../../../../domain/useCases/Miscellaneous/ContractorTerm/GetLOV.UseCase';
import {GetPaymentTermListVrUseCase} from '../../../../domain/useCases/Miscellaneous/ContractorTerm/GetPaymentTermListVr.UseCase';
import {GetPaymentTermListVrDataProps} from '../../../../domain/entities/Miscellaneous/ContractorTerm/GetPaymentTermListVr/GetPaymentTermListVrData';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import ContractorTermCard from './Components/ContractorTermCard';
import ContractorTermCardShimmer from './Components/ContractorTermCardShimmer';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {StatusUpdateUseCase} from '../../../../domain/useCases/Miscellaneous/ContractorTerm/StatusUpdate.UseCase';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';

const ContractorTerm = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [paymentTermList, setPaymentTermList] = useState<
    GetPaymentTermListVrDataProps[]
  >([]);
  const [statusList, setStatusList] = useState<GetLOVData[]>([]);
  const [keyword, setKeyword] = useState('');
  const [isStatusLoading, setIStatusLoading] = useState(false);
  const [isUpdateLoading, setIsUpdateLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<GetLOVData | null>(null);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const miscellaneousRepository = new MiscellaneousRepository();
  const lovUseCase = new GetLOVUseCase(miscellaneousRepository);
  const paymentTermListVrUseCase = new GetPaymentTermListVrUseCase(
    miscellaneousRepository,
  );
  const saveUpdateUseCase = new StatusUpdateUseCase(miscellaneousRepository);
  const {isOpen} = useSelector((state: RootState) => state.filter);

  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    paymentTermList,
    ['mp_acc_partner_id', 'mp_lead_gen_id'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      fetchStatusList();
      fetchPaymentTermList();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        dispatch(setFilter({isOpen: false}));
        setPaymentTermList([]);
        resetLoadMore();
      };
    }, []),
  );

  const fetchPaymentTermList = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      const params: I_Get_Payment_Term_List_Vr = {
        Dlr_Code: userDetails.default_dlr_code,
        Status: selectedStatus?.LovCode || 'Pending',
        Keyword: keyword.trim(),
      };
      const res = await paymentTermListVrUseCase.execute(params);
      setPaymentTermList(res.data ?? []);
    } catch (error: any) {
      //CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStatusList = async () => {
    try {
      setIStatusLoading(true);
      const user = await getUserDetailsUseCase.execute();
      if (!user) return;
      const res = await lovUseCase.execute();

      const statuses = res.data || [];
      setStatusList(statuses);
      const pendingStatus = statuses.find(
        (s: {LovCode: string; lov_code: string}) =>
          s.LovCode === 'Pending' || s.lov_code === 'Pending',
      );

      if (pendingStatus) {
        setSelectedStatus(pendingStatus);
      } else if (statuses.length > 0) {
        setSelectedStatus(statuses[0]);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch status list', 3000);
    } finally {
      setIStatusLoading(false);
    }
  };

  const handleSearch = () => {
    fetchPaymentTermList();
  };

  const handleReset = () => {
    setSelectedStatus(null);
    setKeyword('');
    resetLoadMore();
    fetchPaymentTermList();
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
    {
      id: 'keyword',
      width: 'full',
      component: (
        <CustomInputField
          requiredStar={false}
          isFloatingLabel={false}
          label="Keyword"
          value={keyword}
          onChangeText={setKeyword}
        />
      ),
    },
  ];
  const handleStatusChange = (
    item: GetPaymentTermListVrDataProps,
    status: 'Approved' | 'Rejected',
  ) => {
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'CONTRACTOR TERM',
        subHeaderText: `Are you sure you want to ${status.toLowerCase()}?`,
        confirmActionButtonText: `Yes, ${status.toLowerCase()}!`,
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: async () => {
          try {
            setIsUpdateLoading(true);
            const user = await getUserDetailsUseCase.execute();
            if (!user?.default_dlr_code) {
              CommonToastModel('error', 'User not found', 2000);
              return;
            }

            const req: I_Status_Update_Request = {
              LeadId: item?.mp_lead_gen_id ?? 0,
              Srl: item?.mp_srl ?? 0,
              Status: status,
              Remarks: '',
            };

            if (!req.LeadId || !req.Srl) {
              CommonToastModel('error', 'Invalid request data', 2000);
              return;
            }

            const response = await saveUpdateUseCase.execute(req);
            CommonToastModel(
              'success',
              response.Msg ?? `${status} successful`,
              2000,
            );
            fetchPaymentTermList();
          } catch (e) {
            console.error(`Status update failed:`, e);
            CommonToastModel(
              'error',
              `Failed to ${status.toLowerCase()} status`,
              2000,
            );
          } finally {
            setIsUpdateLoading(false);
            dispatch(hideAlert());
          }
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Project Payment Term Acceptance'}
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
            customComponent={<ContractorTermCardShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <ContractorTermCard
              item={item}
              onPressYes={() => handleStatusChange(item, 'Approved')}
              onPressNo={() => handleStatusChange(item, 'Rejected')}
            />
          )}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<ContractorTermCardShimmer />}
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

export default ContractorTerm;
