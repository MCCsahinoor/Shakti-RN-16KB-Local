import { Dimensions, StyleSheet, View, Text } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import CustomDropdown from '../../components/AllInputs/CustomDropdown';
import CustomFilters, { IFilterItem } from '../../components/CustomFilters';
import { IOutStandingTypeItem } from '../../../domain/entities/OutStandingDetails/OutStandingTypeList';
import { OutStandingTypeListUseCase } from '../../../domain/useCases/OutStandingDetails/OutStandingTypeListUseCase';
import { AuthRepository } from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { OutStandingDetailsRepository } from '../../../infrastructure/repositories/OutstandingDetails/OutStandingDetailsRepository';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { setFilter, toggleFilter } from '../../store/reducers/filterSlice';
import CustomButton from '../../components/AllInputs/CustomButtons';
import { Colors, Fonts } from '../../theme/theme';
import { IRetailerTypeItem } from '../../../domain/entities/OutStandingDetails/ReatailerTypeList';
import {
  IGetDashboardSalesOSTrxParams,
  IGetRetailerListParams,
  IOutStandingListDataAll,
} from '../../../domain/repositories/IOutStandingDetailsRepository';
import { RetailerTypeListUseCase } from '../../../domain/useCases/OutStandingDetails/RetailerTypeListUseCase';
import { OutStandingDetailsListUseCase } from '../../../domain/useCases/OutStandingDetails/OutStandingDetailsListUseCase';
import CustomUltraTable from '../../components/CustomUltraTable';
import { OutStandingListPageIgnation } from '../../../domain/entities/OutStandingDetails/OutStandingDetailsList';
import OutStandingShimmer from './Components/OutsstandingDetailsShimmer';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { formatIndianCurrency } from '../../utils/formatIndianCurrency';
import IconMaterial from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

interface IOutstandingSlabItems {
  slab: string;
  os_amt: number;
  os_perc: string;
  highlighed_YN: 'Y' | 'N';
  seq: string;
}

const OutStandingDetails: React.FC<any> = ({ navigation, route }: any) => {
  const [OutStandingTypeList, setOutStandingTypeList] = useState<
    IOutStandingTypeItem[]
  >([]);
  const [OutStandingSlabList, setOutStandingSlabList] = useState<
    IOutstandingSlabItems[]
  >([]);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const [isSlabLoading, setIsSlabLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<IOutStandingTypeItem | null>(
    null,
  );
  const [selectedSlab, setSelectedSlab] =
    useState<IOutstandingSlabItems | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const OutStandingDetailRepository = new OutStandingDetailsRepository();
  const getOutStandingTypeListUseCase = new OutStandingTypeListUseCase(
    OutStandingDetailRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [retailerList, setRetailerList] = useState<IRetailerTypeItem[]>([]);
  const [OutStandingDetailsList, SetOutStandingDetailsList] =
    useState<IOutStandingListDataAll>();
  const [selectedAccount, setSelectedAccount] =
    useState<IRetailerTypeItem | null>(null);
  const [isAccountLoading, setIsAccountLoading] = useState(true);
  const retailerListUseCase = new RetailerTypeListUseCase(
    OutStandingDetailRepository,
  );
  const OutstandingDetailsListUseCase = new OutStandingDetailsListUseCase(
    OutStandingDetailRepository,
  );
  const [pagination, setPagination] = useState<OutStandingListPageIgnation[]>(
    [],
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [isPaginationLoading, setIsPaginationLoading] = useState(false);

  const windowHeight = Dimensions.get('window').height;
  const tableHeight = isOpen ? windowHeight * 0.30 : windowHeight * 0.50;

  const filterItems: IFilterItem[] = [
    {
      id: 'type',
      width: 'full',
      component: (
        <CustomDropdown
          label="Type"
          dataList={OutStandingTypeList}
          selectedValue={selectedType}
          setSelectedValue={setSelectedType}
          lovValue={'lov_value'}
          requiredStar={true}
          showLoaderContent={isTypeLoading}
          readOnly={isTypeLoading}
        />
      ),
    },
    {
      id: 'slabs',
      width: 'half',
      component: (
        <CustomDropdown
          label="Slab"
          dataList={OutStandingSlabList}
          selectedValue={selectedSlab}
          setSelectedValue={setSelectedSlab}
          lovValue={'slab'}
          requiredStar={true}
          showLoaderContent={isSlabLoading}
          readOnly={isSlabLoading}
        />
      ),
    },
    {
      id: 'A/C',
      width: 'half',
      component: (
        <CustomDropdown
          label="A/C"
          dataList={retailerList}
          selectedValue={selectedAccount}
          setSelectedValue={setSelectedAccount}
          lovValue={'RTLR_NAME'}
          requiredStar={true}
          showLoaderContent={isAccountLoading}
          readOnly={isAccountLoading}
        />
      ),
    },
  ];

  const handleReset = () => {
    setSelectedType(OutStandingTypeList[0]);
    setSelectedSlab(OutStandingSlabList[0]);
    setSelectedAccount(retailerList[0]);
    route.params.selectedSlabSeq = null;
    setCurrentPage(1);
    getOutStandingDetailsList(1, OutStandingSlabList[0].seq);
  };

  const handleSearch = async () => {
    setIsLoading(true);
    await getOutStandingDetailsList(1);
    setIsLoading(false);
  };

  const tableColumns: any = [
    {
      header: 'Doc No',
      dataKey: 'os_trx_no',
      width: 0.8,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Doc Date',
      dataKey: 'os_trx_date',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Doc Type',
      dataKey: 'os_class',
      width: 1,
      cellType: 'TEXT' as const,
    },
    {
      header: 'Amount',
      dataKey: 'os_amount',
      width: 1.2,
      cellType: 'NUMBER' as const,
    },
    {
      header: 'Days',
      dataKey: 'os_age',
      width: 0.6,
      cellType: 'TEXT' as const,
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

  useEffect(() => {
    try {
      if (route?.params?.SlabData.slabData as IOutstandingSlabItems[]) {
        setOutStandingSlabList(route.params.SlabData.slabData);
        setIsSlabLoading(false);

        // If selectedSlabSeq is provided, find and select that slab, otherwise select first
        const selectedSlabSeq = route?.params?.selectedSlabSeq;
        // console.log('selectedSlabSeq: ', selectedSlabSeq);
        if (selectedSlabSeq) {
          const foundSlab = route.params.SlabData.slabData.find(
            (slab: IOutstandingSlabItems) => slab.seq === selectedSlabSeq,
          );
          // console.log('foundSlab: ', foundSlab);
          setSelectedSlab(foundSlab || route.params.SlabData.slabData[0]);
        } else {
          // console.log(
          //   'route.params.SlabData.slabData[0]: ',
          //   route.params.SlabData.slabData[0],
          // );
          setSelectedSlab(route.params.SlabData.slabData[0]);
        }
      }
    } catch (e) {
      console.log(e);
    }
  }, [route?.params]);

  useFocusEffect(
    useCallback(() => {
      const initializeData = async () => {
        setIsLoading(true);
        await getOutStandingTypeList();
        await getRetailerList();

        // If selectedSlabSeq is provided from navigation, pass it directly to API call
        const selectedSlabSeq = route?.params?.selectedSlabSeq;
        let slabIdToUse: string | null = null;
        if (selectedSlabSeq && route?.params?.SlabData?.slabData) {
          const foundSlab = route.params.SlabData.slabData.find(
            (slab: IOutstandingSlabItems) => slab.seq === selectedSlabSeq,
          );
          if (foundSlab) {
            setSelectedSlab(foundSlab);
            slabIdToUse = foundSlab.seq;
          }
        }

        await getOutStandingDetailsList(1, slabIdToUse);
        setIsLoading(false);
      };

      initializeData();
      dispatch(setFilter({ isOpen: true }));

      return () => {
        setIsApiCall(false);
        setIsLoading(true);
        setOutStandingTypeList([]);
        setRetailerList([]);
        setSelectedType(null);
        setSelectedSlab(null);
        setSelectedAccount(null);
        setPagination([]);
        setCurrentPage(1);
      };
    }, []),
  );

  const getOutStandingTypeList = async () => {
    try {
      setIsTypeLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsTypeLoading(false);
        return;
      }

      const accountTypeList = await getOutStandingTypeListUseCase.execute();
      if (accountTypeList.isValid) {
        setOutStandingTypeList(accountTypeList.result);
        setSelectedType(accountTypeList.result[0]);
      }
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch account types', 3000);
    } finally {
      setIsTypeLoading(false);
    }
  };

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

      setIsAccountLoading(false);
    } catch (error) {
      CommonToastModel('error', 'Failed to fetch retailer list', 3000);
    } finally {
      setIsAccountLoading(false);
    }
  };

  const getTableData = () => {
    let data: any[] = OutStandingDetailsList?.OutStandingDetailsListData ?? [];
    return data;
  };

  const getOutStandingDetailsList = async (
    pageNumber: number,
    slabIdOverride?: string | null,
  ) => {
    try {
      setIsPaginationLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;

      const credentials: IGetDashboardSalesOSTrxParams = {
        dealerCode: userDetails.default_dlr_code,
        childCode: selectedAccount ? selectedAccount.RTLR_CODE : 'ALL',
        indicator: selectedType ? selectedType.lov_code : '2',
        slabId: slabIdOverride || (selectedSlab ? selectedSlab.seq : '0'),
        pgNo: pageNumber,
      };
      console.log('credentials: ', credentials);
      const OutStanddingDetailList =
        await OutstandingDetailsListUseCase.execute(credentials);
      SetOutStandingDetailsList(OutStanddingDetailList);
      // dispatch(setFilter({isOpen: false}));
      setPagination(OutStanddingDetailList.PageIgnationData);
    } catch (error) {
      CommonToastModel('error', 'Error fetching Unpaid Amount List:', 3000);
    } finally {
      setIsPaginationLoading(false);
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Unpaid Amount Details'}
        borderRadius={10}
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
        <View style={{ paddingHorizontal: 10, paddingTop: 10 }}>
          <CustomShimmerEffect width={100} height={40} borderRadius={8} count={1} />
        </View>
      ) : (
        <View style={styles.balanceRow}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconMaterial
              name="wallet"
              size={18}
              color={Colors.GreenColor}
              style={{ marginRight: 6 }}
            />
            <Text style={styles.balanceLabel}>Total Amount</Text>
          </View>
          <Text style={styles.balanceAmount}>
            ₹ {formatIndianCurrency(pagination[0]?.totalAmount ?? 0)}
          </Text>
        </View>
      )}

      <View style={styles.tableContainer}>
        {isLoading ? (
          <OutStandingShimmer />
        ) : (
          <CustomUltraTable
            columns={tableColumns}
            rowHeight={40}
            fontSize={10}
            autoAdjustRowHeight={true}
            showDynamicPagination={true}
            isLoadingContent={isPaginationLoading}
            currentPage={currentPage - 1}
            groupByField="dlr_dealer_name"
            enableGrouping={true}
            totalPages={
              pagination[0]?.remainingPage ? pagination[0].remainingPage + 1 : 1
            }
            onPageChange={(page: number) => {
              const newPage = page + 1;
              setCurrentPage(newPage);
              getOutStandingDetailsList(newPage);
            }}
            paginationInfo={{
              page_no_desc: pagination[0]?.pageNoDescription,
              remaining_page: pagination[0]?.remainingPage > 0,
            }}
            scrollable={true}
            maxHeight={tableHeight}
            data={getTableData()}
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
    paddingHorizontal: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    marginVertical: 10,
    marginHorizontal: 10,
    borderRadius: 4,
    backgroundColor: Colors.full_white,
    borderLeftWidth: 5,
    borderWidth: 1,
    borderLeftColor: Colors.GreenColor,
    borderRightColor: Colors.GreenColor + '90',
    borderTopColor: Colors.GreenColor + '90',
    borderBottomColor: Colors.GreenColor + '90',
  },
  balanceLabel: {
    fontSize: 12,
    color: Colors.textColor,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 18,
  },
  balanceAmount: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 18,
    color: Colors.textColor,
  },
});

export default OutStandingDetails;
