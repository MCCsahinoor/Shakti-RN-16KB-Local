import {Text, View} from 'react-native';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomFilters, {IFilterItem} from '../../components/CustomFilters';
import {useCallback, useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../store';
import {setFilter, toggleFilter} from '../../store/reducers/filterSlice';
import CustomMonthYearPicker from '../../components/AllInputs/CustomMonthYearPicker';
import CustomFlatList from '../../components/CustomFlatList';
import {AuthRepository} from '../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {SchemeListRepository} from '../../../infrastructure/repositories/Schemes/SchemeListRepository';
import {GetSchemeListUseCase} from '../../../domain/useCases/Schemes/SchemeList.UseCase';
import {I_SchemeList_Request} from '../../../domain/repositories/ISchemesRepository';
import moment from 'moment';
import {useFocusEffect} from '@react-navigation/native';
// import {SchemeListDataProps} from '../../../domain/entities/SchemeDocs/SchemeListData';
import {SchemeListDataProps} from '../../../domain/entities/Schemes/SchemeDocs/SchemeListData';
import SchemeListItem from './components/SchemeListItem';
import {StyleSheet} from 'react-native';
import {Colors} from '../../theme/theme';
import RNFS from 'react-native-fs';
import {useSearchAndLoadMore} from '../../hooks/useSearchAndLoadMore';
import SchemeDocsShimmer from './components/SchemeDocsShimmer';
import {Linking} from 'react-native';
import {CommonToastModel} from '../../utils/ToastMessageModel';
import {ScrollView} from 'react-native-gesture-handler';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

const SchemeDocs: React.FC<any> = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(true);
  const [downloadingSchemes, setDownloadingSchemes] = useState<{
    [key: string]: boolean;
  }>({});
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [schemeList, setSchemeList] = useState<SchemeListDataProps[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [selectedType, setSelectedType] = useState('start');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const {setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore(schemeList, ['sch_scheme_name', 'sch_scheme_code'], {
      itemsPerPage: 10,
      initialPage: 1,
    });

  const authRepository = new AuthRepository();
  const schemeRepository = new SchemeListRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const SchemeListUseCase = new GetSchemeListUseCase(schemeRepository);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'status',
      width: 'half',
      component: (
        <CustomSwitchBox
          defaultTrue={false}
          onPress={(value: string) => {
            setIsLoading(true);
            setSelectedType(value);
            GetSchemeList(value);
          }}
          boxheight={40}
          fontSize={13}
          disabled={false}
          options={[
            {title: 'START', value: 'start'},
            {title: 'END', value: 'end'},
          ]}
          selectedValue={selectedType}
        />
      ),
    },

    {
      id: 'monthYear',
      width: 'half',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={date => {
            setIsLoading(true);
            setSelectedDate(date);
          }}
          minimumDate={new Date(2001, 0)}
          maximumDate={new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
        />
      ),
    },
  ];

  useFocusEffect(
    useCallback(() => {
      GetSchemeList('start');
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setSchemeList([]);
        resetLoadMore();
        // setSelectedDate();
      };
    }, [selectedDate]),
  );

  const GetSchemeList = async (type: string) => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      setIsApiCall(true);
      const params: I_SchemeList_Request = {
        UserId: userDetails.userId,
        Yr: moment(selectedDate).format('YYYY'),
        Mnth: moment(selectedDate).format('MM'),
        StartEnd: type.toLowerCase(),
        selectDlr: userDetails.default_dlr_code,
      };
      console.log('params====>', params);
      setIsLoading(true);
      const schemeDocsList = await SchemeListUseCase.execute(params);
      const schemeData = schemeDocsList.data;
      console.log('this si schemeListData', schemeData);
      setIsLoading(false);
      setSchemeList(schemeData);
    } catch (error) {
      console.log(error);
    }
  };

  const downloadAndOpenFile = async (
    doc_url: string,
    sch_scheme_code: string,
  ) => {
    if (doc_url) {
      console.log('Downloading file:', doc_url);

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
        console.log('this is response', response);
        console.log('Download complete');

        if (response.statusCode === 200) {
          await Linking.openURL(doc_url);
          // await Linking.openURL(`file://${downloadPath}`);
        } else {
          throw new Error('Download failed');
        }
      } catch (err) {
        console.log('Download failed:', err);
        CommonToastModel('error', 'Failed to download file', 3000);
      } finally {
        setDownloadingSchemes(prev => ({
          ...prev,
          [sch_scheme_code]: false,
        }));
      }
    } else {
      console.log('Invalid file URL.');
      CommonToastModel('error', 'Invalid file URL', 3000);
      setDownloadingSchemes(prev => ({
        ...prev,
        [sch_scheme_code]: false,
      }));
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        headerTitle={'Scheme List'}
        navigation={navigation}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={false}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{marginHorizontal: 14, marginTop: 10}}>
          <CustomShimmerEffect
            count={8}
            customComponent={<SchemeDocsShimmer />}
            height={100}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item}) => (
            <SchemeListItem
              item={item}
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
          shimmerComponent={<SchemeDocsShimmer />}
          shimmerHeight={100}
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
    padding: 16,
  },
});

export default SchemeDocs;
