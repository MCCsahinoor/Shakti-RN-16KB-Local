import {FlatList, View} from 'react-native';
import {Text} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useCallback, useEffect, useState} from 'react';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {RootState} from '../../../store/rootReducer';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {IFinYearList} from '../../../../domain/entities/AMC/FinYearList';
import {AMCRepository} from '../../../../infrastructure/repositories/AMC/AMCRepositorty';
import {FinYearUseCase} from '../../../../domain/useCases/AMC/FinYearUseCase';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {useFocusEffect} from '@react-navigation/native';
import {PaintersRepository} from '../../../../infrastructure/repositories/Painters/painters.repositories';
import {GetMasterPainterUseCase} from '../../../../domain/useCases/Painters/MasterPainterUseCase';
import {MasterPainterDataProps} from '../../../../domain/entities/MasterPainter/MasterPainterData';
import CustomFlatList from '../../../components/CustomFlatList';
import SchemeReconcilationShimmer from '../../AccountsWithBerger/Components/SchemeReconcilation/SchemeReconcilationShimmer';
import {StyleSheet} from 'react-native';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CN85DistributorShimmer from '../../ColorBank/Components/CN85/CN85DistributorShimmer';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import MasterPainterListShimmer from './Components/MasterPainterListShimmer';
import MasterPainterGridShimmer from './Components/MasterPainterGridShimmer';
import React from 'react';
import PainterCard from './Components/PainterCard';
import PainterGrid from './Components/MasterPainterGrid';
import {
  I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request,
  I_MasterPainter_Request,
} from '../../../../domain/repositories/IPaintersRepository';
import {Colors} from '../../../theme/theme';
import NoDataFound from '../../../components/NoDataFound';
import {GetDashboardPntrWiseLeadDtlsUseCase} from '../../../../domain/useCases/Painters/GetDashboardPntrWiseLeadDtls.UseCase';
import {GetDashboardPntrWiseLeadDtlsData} from '../../../../domain/entities/MasterPainter/GetDashboardPntrWiseLeadDtlsData';

const MasterPainters: React.FC<any> = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [isBuisnessDataLoading, setBuisnessDataLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('list');
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [finYearList, setFinYearList] = useState<IFinYearList[]>([]);
  const [selectedFinYear, setSelectedFinYear] = useState<IFinYearList | null>(
    null,
  );
  const [isFinYearCalled, setIsFinYearCalled] = useState(false);
  const amcRepository = new AMCRepository();
  const finYearUseCase = new FinYearUseCase(amcRepository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [isApiCall, setIsApiCall] = useState(false);
  const [masterPainterList, setMasterPainterList] = useState<
    MasterPainterDataProps[]
  >([]);

  const {userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [isFetching, setIsFetching] = useState(false);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [painterWiseData, setPainterWiseData] = useState<
    GetDashboardPntrWiseLeadDtlsData[]
  >([]);
  const take = 10;

  const masterPainterRepository = new PaintersRepository();
  const MasterPainterUseCase = new GetMasterPainterUseCase(
    masterPainterRepository,
  );
  const DashboardPntrWiseLeadDtlsUseCase =
    new GetDashboardPntrWiseLeadDtlsUseCase(masterPainterRepository);

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      getFinYearList();
      fetchUserDetails();
      return () => {
        setIsApiCall(false);
        setFinYearList([]);
        setSelectedFinYear(null);
        setMasterPainterList([]);
      };
    }, []),
  );

  const getFinYearList = async () => {
    try {
      setIsFinYearCalled(true);
      const finYearList = await finYearUseCase.execute();

      if (finYearList.result && finYearList.result.length > 0) {
        setFinYearList(finYearList.result);
        setSelectedFinYear(prev => {
          if (prev) return prev;

          const currentFinYear = finYearList.result.find(
            (item: IFinYearList) => item.fin_current === 'Y',
          );
          return currentFinYear ?? finYearList.result[0];
        });
      } else {
        setIsLoading(false);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
      setIsLoading(false);
    } finally {
      setIsFinYearCalled(false);
    }
  };

  const fetchMasterPainterList = async (skipValue = 0) => {
    try {
      if (!userDetails || !selectedFinYear) return;

      if (skipValue === 0) {
        setIsLoading(true);
        setMasterPainterList([]);
        setHasMore(true);
      } else {
        setIsFetching(true);
      }
      setIsApiCall(true);
      const params: I_MasterPainter_Request = {
        UserId: userDetails.userId,
        dlrCode: userDetails.default_dlr_code,
        finYr: selectedFinYear.fin_year,
        skip: skipValue,
        take,
        SearchKey: '',
      };
      const MasterPainterData = await MasterPainterUseCase.execute(params);
      if (skipValue === 0) {
        setMasterPainterList(MasterPainterData.data);
      } else {
        setMasterPainterList(prev => [...prev, ...MasterPainterData.data]);
      }
      if (MasterPainterData.data.length < take) {
        setHasMore(false);
      } else {
        setHasMore(true);
      }
      setSkip(skipValue + take);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsApiCall(false);
      setIsLoading(false);
      setIsFetching(false);
    }
  };

  const GetDashboardPntrWiseLeadDtls = async (guid: string) => {
    try {
      setBuisnessDataLoading(true);
      setIsApiCall(true);
      const params: I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request = {
        pntrGUID: guid,
      };
      const PainterWiseData = await DashboardPntrWiseLeadDtlsUseCase.execute(
        params,
      );
      setPainterWiseData(PainterWiseData.data);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsApiCall(false);
      setIsLoading(false);
      setBuisnessDataLoading(false);
    }
  };

  const renderFooter = () => {
    if (!isFetching || !hasMore) return null;
    return (
      <View style={{marginHorizontal: 10, marginTop: 10}}>
        <CustomShimmerEffect
          count={1}
          customComponent={
            selectedType === 'list' ? (
              <MasterPainterListShimmer />
            ) : (
              <MasterPainterGridShimmer />
            )
          }
          height={350}
          width="100%"
          borderRadius={8}
        />
      </View>
    );
  };

  useEffect(() => {
    if (userDetails && selectedFinYear) {
      setSkip(0);
      fetchMasterPainterList(0);
    }
  }, [userDetails, selectedFinYear]);

  const filterItems: IFilterItem[] = [
    {
      id: 'status',
      width: 'half',
      component: (
        <CustomSwitchBox
          defaultTrue={false}
          onPress={(value: string) => {
            setSelectedType(value);
          }}
          boxheight={40}
          fontSize={13}
          disabled={false}
          options={[
            {title: 'GRID', value: 'grid'},
            {title: 'LIST', value: 'list'},
          ]}
          selectedValue={selectedType}
        />
      ),
    },
    {
      id: 'finYear',
      width: 'half',
      component: (
        <CustomDropdown
          label="Fin Year"
          dataList={finYearList}
          selectedValue={selectedFinYear}
          setSelectedValue={(value: IFinYearList | null) => {
            setSelectedFinYear(value);
            setSkip(0);
          }}
          lovValue="dis_fin_year"
          requiredStar={true}
          placeholder="Select"
          showLoaderContent={isFinYearCalled}
          readOnly={isFinYearCalled}
        />
      ),
    },
  ];

  const handleSearch = (value: string) => {
    // Implement local search if needed
  };

  const handleViewPoints = (painterCode: string) => {
    navigation.navigate('TYPoint', {
      painterCode,
      finYr: selectedFinYear?.fin_year,
    });
  };

  const renderItem = ({item}: any) => {
    if (selectedType === 'list') {
      return (
        <View style={{paddingHorizontal: 8, marginTop: 8}}>
          <PainterCard
            item={item}
            isSelected={selectedUserId === item.painter_guid}
          />
        </View>
      );
    } else {
      return (
        <View style={{paddingHorizontal: 8, marginTop: 8}}>
          <PainterGrid
            item={item}
            isSelected={selectedUserId === item.painter_guid}
            painterWiseData={painterWiseData}
            onPress={handlePainterSelect}
            onAccordionToggle={(guid: string) => {
              handlePainterSelect(guid);
            }}
            isLoading={
              isBuisnessDataLoading && selectedUserId === item.painter_guid
            }
            selectedYear={selectedFinYear}
          />
        </View>
      );
    }
  };

  const loadMore = () => {
    if (!isFetching && hasMore) {
      fetchMasterPainterList(skip);
    }
  };

  const handlePainterSelect = (guid: string) => {
    setSelectedUserId(guid);
    GetDashboardPntrWiseLeadDtls(guid);
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        headerTitle={'Master Painter'}
        navigation={navigation}
        height={100}
      />

      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={true}
        disableLocalSearch={masterPainterList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      <View style={{flex: 1}}>
        {isLoading ? (
          <View style={{marginHorizontal: 10, marginTop: 10}}>
            <CustomShimmerEffect
              count={8}
              customComponent={
                selectedType === 'list' ? (
                  <MasterPainterListShimmer />
                ) : (
                  <MasterPainterGridShimmer />
                )
              }
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
        ) : masterPainterList.length === 0 ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <NoDataFound isApiCall={isApiCall} />
          </View>
        ) : (
          <FlatList
            contentContainerStyle={{}}
            data={masterPainterList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderItem}
            onEndReached={loadMore}
            onEndReachedThreshold={0.3}
            ListFooterComponent={renderFooter}
            //numColumns={selectedType === 'grid' ? 2 : 1}
            key={selectedType} // Force re-render on type change
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 10,
    paddingTop: 16,
    paddingBottom: 10,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default MasterPainters;
