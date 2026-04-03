import React, {useCallback, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {Colors} from '../../../theme/theme';
import {useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {RootState} from '../../../store/rootReducer';
import {useDispatch} from 'react-redux';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {AccountStatementRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/AccountStatementRepository';
import {RetailerTypeListUseCase} from '../../../../domain/useCases/AccountsWithBerger/RetailerTypeListUseCase';
import {IGetRetailerListParams} from '../../../../domain/repositories/IAccountStatementRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {IRetailerTypeItem} from '../../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {ChequeInventoryRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/ChequeInventoryRepository';
import {DlrListUseCase} from '../../../../domain/useCases/AccountsWithBerger/DlrListUseCase';
import {IChequeInventoryDealer} from '../../../../domain/entities/AccountsWithBerger/ChequeInventoryResponse.entities';
import {ICommonPagination} from '../../../../domain/entities/Common/CommonPagination.entities';
import CustomUltraTable from '../../../components/CustomUltraTable';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import IonIcon from 'react-native-vector-icons/Ionicons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomUltraTableShimmer from '../../../components/Shimmer/CustomUltraTableShimmer';

const ChequeInventory = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.4 : windowHeight * 0.55;
  const [isAccountLoading, setIsAccountLoading] = useState(false);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);
  const [retailerList, setRetailerList] = useState<IRetailerTypeItem[]>([]);
  const [selectedAccount, setSelectedAccount] =
    useState<IRetailerTypeItem | null>(null);
  const [dlrList, setDlrList] = useState<IChequeInventoryDealer[]>([]);
  const [pagination, setPagination] = useState<ICommonPagination[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const accountStatementRepository = new AccountStatementRepository();
  const retailerListUseCase = new RetailerTypeListUseCase(
    accountStatementRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const chequeInventoryRepository = new ChequeInventoryRepository();
  const getDlrListUseCase = new DlrListUseCase(chequeInventoryRepository);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const initializeData = async () => {
        setIsLoading(true);
        await getRetailerList();
        await getDlrList();
        setIsLoading(false);
      };
      initializeData();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsAccountLoading(false);
        setRetailerList([]);
        setSelectedAccount(null);
        setDlrList([]);
        setPagination([]);
        setCurrentPage(1);
      };
    }, []),
  );

  const getRetailerList = async () => {
    try {
      setIsAccountLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsAccountLoading(false);
        return;
      }
      const credentials: IGetRetailerListParams = {
        dealerCode: userDetails.default_dlr_code,
      };
      const retailerList = await retailerListUseCase.execute(credentials);
      if (retailerList.isValid) {
        setRetailerList(retailerList.result);
        setSelectedAccount(retailerList.result[0]);
      }
    } catch (error) {
      console.log('Error fetching retailer list:', error);
    } finally {
      setIsAccountLoading(false);
    }
  };

  const getDlrList = async (pageNumber: number = 1) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const dlrList = await getDlrListUseCase.execute({
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount?.RTLR_CODE || 'All',
        pgNo: pageNumber.toString(),
      });
      setDlrList(dlrList.Dealers);
      setPagination(dlrList.Pagination);
    } catch (error) {
      console.log('Error fetching DlrList:', error);
    } finally {
      setIsPaginationLoading(false);
    }
  };

  const handleSearch = async () => {
    setIsLoading(true);
    setCurrentPage(1);
    await getDlrList(1);
    setIsLoading(false);
  };

  const tableColumns = [
    {
      header: 'Dealer Name',
      dataKey: 'dlr_name',
      width: 3.5,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Cheque Count',
      dataKey: 'chq_cnt',
      width: 2,
      cellType: 'NUMBER' as const,
      renderCell: (item: IChequeInventoryDealer) => (
        <Text style={styles.chequeCountText}>{item.chq_cnt}</Text>
      ),
    },
    {
      header: 'Action',
      dataKey: 'action',
      width: 1,
      cellType: 'NUMBER' as const,
      renderCell: (item: IChequeInventoryDealer) => (
        <View style={styles.actionButtonContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() =>
              navigation.push('MainStack', {
                screen: COMMON_APP_ROUTE_NAME.InventorySiteList,
                params: {
                  dealerInfo: item,
                },
              })
            }>
            <IonIcon
              name="arrow-redo-outline"
              size={14}
              color={Colors.full_white}
            />
          </TouchableOpacity>
        </View>
      ),
    },
  ];

  const filterItems: IFilterItem[] = [
    {
      id: 'A/C',
      width: 'full',
      component: (
        <CustomDropdown
          label="A/C"
          dataList={retailerList}
          selectedValue={selectedAccount}
          setSelectedValue={setSelectedAccount}
          lovValue={'RTLR_NAME'}
          requiredStar={true}
          showLoaderContent={isAccountLoading}
          readOnly={isAccountLoading || retailerList.length > 0}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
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
        headerTitle={'Cheque Inventory'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        actionButtons={actionButtons}
      />
      <View style={styles.tableContainer}>
        {isLoading ? (
          <CustomUltraTableShimmer
            headerColumnNo={tableColumns.length}
            tableRowNo={5}
            tableColumnNo={tableColumns.length}
          />
        ) : (
          <CustomUltraTable
            data={dlrList}
            columns={tableColumns}
            autoAdjustRowHeight
            fontSize={12}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            totalPages={
              pagination[0]?.remaining_page
                ? pagination[0].remaining_page + 1
                : 1
            }
            onPageChange={page => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getDlrList(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.page_no_desc,
              remaining_page: pagination[0]?.remaining_page > 0,
            }}
            scrollable={true}
            maxHeight={tableHeight}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  tableContainer: {
    flex: 1,
    padding: 10,
  },
  chequeCountText: {
    color: Colors.primary_shades_bg_5,
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: Colors.primary_shades_bg_4,
    padding: 5,
    borderRadius: 20,
    width: 25,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    alignSelf: 'center',
  },
  actionButtonContainer: {
    alignSelf: 'flex-end',
  },
});

export default ChequeInventory;
