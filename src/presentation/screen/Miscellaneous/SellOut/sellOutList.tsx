import { FlatList, Linking, Text, TouchableOpacity, View } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { useCallback, useEffect, useState } from 'react';
import { FinYearUseCase } from '../../../../domain/useCases/AMC/FinYearUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { AMCRepository } from '../../../../infrastructure/repositories/AMC/AMCRepositorty';
import { IFinYearList } from '../../../../domain/entities/AMC/FinYearList';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { useFocusEffect } from '@react-navigation/native';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { AppDispatch } from '../../../store';
import { useDispatch, useSelector } from 'react-redux';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { RootState } from '../../../store/rootReducer';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import { MasterPainterDataProps } from '../../../../domain/entities/MasterPainter/MasterPainterData';
import { PaintersRepository } from '../../../../infrastructure/repositories/Painters/painters.repositories';
import { GetMasterPainterUseCase } from '../../../../domain/useCases/Painters/MasterPainterUseCase';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import CustomDatePicker from '../../../components/AllInputs/CustomDatePicker';
import moment from 'moment';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { SellOutRepository } from '../../../../infrastructure/repositories/Miscellaneous/SellOutRepository';
import { SellOutProps } from '../../../../domain/entities/Miscellaneous/SellOut/SellOut';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import SelloutSchemeList from './Component/sellOutSchemeList';
import { StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomCards from '../../../components/CustomCards';
import { ScrollView } from 'react-native-gesture-handler';
import SelloutSchemeListShimmer from './Component/sellOutSchemeListShimmer';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import RNFS from 'react-native-fs';
import { GetSellOutSchemeUseCase } from '../../../../domain/useCases/Miscellaneous/SellOut/SellOutSchemeList.UseCase';
import CustomDropdownWithSkip from '../../../components/AllInputs/CustomDropdownWithSkip';
import { I_MasterPainter_Request } from '../../../../domain/repositories/IPaintersRepository';

const Sellout = ({ navigation, route }: any) => {
  const [isFinYearCalled, setIsFinYearCalled] = useState(false);
  const amcRepository = new AMCRepository();
  const finYearUseCase = new FinYearUseCase(amcRepository);
  const authRepository = new AuthRepository();
  const [finYearList, setFinYearList] = useState<IFinYearList[]>([]);
  const [selectedFinYear, setSelectedFinYear] = useState<IFinYearList | null>(null);
  const [isTypeLoading, setIsTypeLoading] = useState(false);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [masterPainterList, setMasterPainterList] = useState<MasterPainterDataProps[]>([]);
  const [sellOutSchemeList, setSellOutSchemeList] = useState<SellOutProps[]>([]);
  const [downloadingSchemes, setDownloadingSchemes] = useState<{ [key: string]: boolean }>({});
  const [selectedPainterName, setSelectedPainterName] = useState<MasterPainterDataProps | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const masterPainterRepository = new PaintersRepository();
  const MasterPainterUseCase = new GetMasterPainterUseCase(masterPainterRepository);
  const sellOutRepository = new SellOutRepository();
  const sellOutUseCase = new GetSellOutSchemeUseCase(sellOutRepository);
  const [asOnDate, setAsOnDate] = useState(moment().format('YYYY-MM-DD'));
  const [asOnDateVisible, setAsOnDateVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('start');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const take = 10;
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getFinYearList();
      return () => {
        setIsApiCall(false);
        setIsLoading(false);
        setSellOutSchemeList([]);
        setDownloadingSchemes({});
        setSelectedPainterName(null);
        setSelectedFinYear(null);
        setSelectedUserId('');
        setSkip(0);
        setHasMore(true);
        setIsFetching(false);
        setAsOnDate(moment().format('YYYY-MM-DD'));
        setAsOnDateVisible(false);
        setSelectedType('start');
      };
    }, []),
  );

  useEffect(() => {
    if (selectedFinYear) fetchPainterName(0, "", selectedFinYear);
  }, [selectedFinYear]);

  const getFinYearList = async () => {
    try {
      setIsFinYearCalled(true);
      const finYearList = await finYearUseCase.execute();
      if (finYearList.result && finYearList.result.length > 0) {
        setFinYearList(finYearList.result);
        const currentFinYear = finYearList.result.find((item: IFinYearList) => item.fin_current === 'Y');
        if (currentFinYear) {
          setSelectedFinYear(currentFinYear);
          fetchPainterName(0, "", currentFinYear);
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsFinYearCalled(false);
    }
  };

  const fetchPainterName = async (skipValue = 0, searchKeyword = '', currentFinYear: IFinYearList | null) => {
    try {
      setIsTypeLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      if (skipValue === 0) {
        setMasterPainterList([]);
        setHasMore(true);
      } else {
        setIsFetching(true);
      }
      const params: I_MasterPainter_Request = {
        UserId: userDetails.userId,
        dlrCode: userDetails.default_dlr_code,
        finYr: currentFinYear?.fin_year ?? "",
        skip: skipValue,
        take,
        SearchKey: searchKeyword || '',
      };
      const MasterPainterData = await MasterPainterUseCase.execute(params);
      if (skipValue === 0) {
        setMasterPainterList(MasterPainterData.data);
      } else {
        setMasterPainterList(prev => [...prev, ...MasterPainterData.data]);
      }

      setSkip(skipValue + take);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsTypeLoading(false);
      setIsFetching(false);
    }
  };

  const getSellOutScheme = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      if (!selectedPainterName) {
        CommonToastModel('error', 'Please select a Painter first', 3000);
        return;
      }
      const params = {
        PainterCode: selectedPainterName?.painter_code ?? '',
        Year: asOnDate.substring(0, 4),
        Month: asOnDate.substring(5, 7),
        StartOrEnd: selectedType,
      };
      const SellOutSchemeList = await sellOutUseCase.execute(params);
      const sellOutSchemeDetails = SellOutSchemeList.data;
      setSellOutSchemeList(sellOutSchemeDetails);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const showSchemeList = () => {
    getSellOutScheme();
  };

  const loadMore = () => {
    if (!isFetching && hasMore) {
      fetchPainterName(skip, "", selectedFinYear);
    }
  };

  const searchByKeyword = (value: string) => {
    if (value) {
      fetchPainterName(0, value, selectedFinYear);
    }
  };

  const filterItems: IFilterItem[] = [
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
          }}
          lovValue="dis_fin_year"
          requiredStar={true}
          placeholder="Select"
          showLoaderContent={isFinYearCalled}
          readOnly={isFinYearCalled}
        />
      ),
    },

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
            { title: 'START', value: 'start' },
            { title: 'END', value: 'end' },
          ]}
          selectedValue={selectedType}
        />
      ),
    },
    {
      id: 'name',
      width: 'full',
      component: (
        <CustomDropdownWithSkip
          label="Painter"
          dataList={masterPainterList}
          selectedValue={selectedPainterName}
          setSelectedValue={(value: MasterPainterDataProps | null) => { setSelectedPainterName(value); }}
          lovValue={'painter_name'}
          requiredStar={true}
          showLoaderContent={isTypeLoading}
          readOnly={isTypeLoading}
          onEndReachedExecuted={() => { loadMore() }}
          isServerSearch={true}
          isSearchKeyword={(value: string) => { searchByKeyword(value) }}
        />
      ),
    },
    {
      id: 'datepicker',
      width: 'full',
      component: (
        <View>
          <CustomDatePicker
            label="Select Date"
            selectedDate={asOnDate}
            onSelectDate={setAsOnDate}
            isVisible={asOnDateVisible}
            setIsVisible={setAsOnDateVisible}
            paddingHorizontal={1}
            paddingBottom={2}
            paddingTop={1}
            showLabel={true}
          />
        </View>
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="GO"
        onPress={() => showSchemeList()}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
      />
    </>
  );


  const downloadAndOpenFile = async (
    doc_url: string,
    sch_scheme_code: string,
  ) => {
    if (doc_url) {
      setDownloadingSchemes(prev => ({
        ...prev,
        [sch_scheme_code]: true,
      }));

      const fileName = doc_url.substring(doc_url.lastIndexOf('/') + 1);
      const downloadPath = `${RNFS.DocumentDirectoryPath}/${fileName}`;

      try {
        const download = RNFS.downloadFile({
          fromUrl: doc_url,
          toFile: downloadPath,
        });

        const response = await download.promise;

        if (response.statusCode === 200) {
          await Linking.openURL(doc_url);
        } else {
          throw new Error('Download failed');
        }
      } catch (err) {
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        setDownloadingSchemes(prev => ({
          ...prev,
          [sch_scheme_code]: false,
        }));
      }
    } else {
      CommonToastModel('error', 'Invalid file URL', 3000);
      setDownloadingSchemes(prev => ({
        ...prev,
        [sch_scheme_code]: false,
      }));
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomPageHeader
        headerTitle={'SellOut'}
        navigation={navigation}
        height={100}
      />

      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        disableLocalSearch={true}
        isOpen={isOpen}
        actionButtons={actionButtons}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />

      {isLoading ? (
        <View style={{ marginHorizontal: 14, marginTop: 10 }}>
          <CustomShimmerEffect
            count={8}
            customComponent={<SelloutSchemeListShimmer />}
            height={80}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={sellOutSchemeList}
          renderItem={({ item }) => (
            <SelloutSchemeList
              item={item}
              key={item.sch_scheme_code}
              year={asOnDate.substring(0, 4)}
              month={asOnDate.substring(5, 7)}
              painterGuid={masterPainterList[0]?.painter_guid}
              schemeName={item.sch_scheme_name}
              schemePeriod={item.period}
              schemeDoc={item.doc_url}
              isSelected={selectedUserId === item.sch_scheme_code}
              onPress={downloadAndOpenFile}
              isDownloading={downloadingSchemes[item.sch_scheme_code] || false}
            />
          )}
          keyExtractor={item => item.sch_scheme_code}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          showShimmer={true}
          shimmerComponent={<SelloutSchemeListShimmer />}
          shimmerHeight={80}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
          onEndReachedThreshold={0.5}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  container: {
    flex: 1,
    padding: 10,
    marginTop: 20,
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: '#fff',
    borderRadius: 15,
  },
  header: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary_tints_bg_8,

    textAlign: 'center',
    marginTop: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,

    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary_shades_bg_5,
  },
  code: {
    fontSize: 12,
    color: '#666',
  },
  date: {
    fontSize: 12,
    color: '#444',
  },

  downloadButton: {
    padding: 8,
    backgroundColor: Colors.full_white,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadProgress: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadingButton: {
    backgroundColor: Colors.primary_tints_bg_10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});

export default Sellout;
