import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {StyleSheet, View} from 'react-native';
import {Colors} from '../../../theme/theme';
import {useCallback, useEffect, useState} from 'react';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import moment from 'moment';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {useFocusEffect} from '@react-navigation/native';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {IdeaLeadRepository} from '../../../../infrastructure/repositories/IdeaLead/IdeaLeadRepository';
import {GetIdeaLeadListUseCase} from '../../../../domain/useCases/IdeaLeads/GetIdeaLeadList.UseCase';
import {I_Get_Idea_Lead_List_Request} from '../../../../domain/repositories/IIdeaLeadRepository';
import {GetIdeaLeadListData} from '../../../../domain/entities/IdeaLeads/GetIdeaLeadListData';
import CustomDatePicker from '../../../components/AllInputs/CustomDatePicker';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomFlatList from '../../../components/CustomFlatList';
import ShimmerCard from './Components/ShimmerCard';
import IdeaLeadCard from './Components/IdeaLeadCard';
import NoDataFound from '../../../components/NoDataFound';
import React from 'react';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';

const IdeaLeadsList = ({navigation, route}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [ideaLeadList, setIdeaLeadList] = useState<GetIdeaLeadListData[]>([]);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const ideaLeadListRepository = new IdeaLeadRepository();
  const ideaLeadListUseCase = new GetIdeaLeadListUseCase(
    ideaLeadListRepository,
  );
  const [selectedValue, setSelectedValue] = useState<{
    status: string;
    value: string;
  } | null>(null);
  const [asOnDate, setAsOnDate] = useState(moment().format('YYYY-MM-DD'));
  const [asOnDateVisible, setAsOnDateVisible] = useState(false);
  const [keyword, setKeyword] = useState('');
  const leadStatusOptions = [
    {status: 'New', value: 'New'},
    {status: 'WIP', value: 'WIP'},
    {status: 'WON', value: 'WON'},
    {status: 'COMPLETED', value: 'COMPLETED'},
    {status: 'LOST', value: 'LOST'},
  ];

  const {
    searchQuery,
    setSearchQuery,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(ideaLeadList, ['lead_id', 'cli_auto_id'], {
    itemsPerPage: 10,
    initialPage: 1,
  });

  useFocusEffect(
    useCallback(() => {
      GetIdeaLeadList();
      dispatch(setFilter({isOpen: true}));
      return () => {
        setIsApiCall(false);
        setIdeaLeadList([]);
        resetLoadMore();
      };
    }, []),
  );

  const handleSearch = () => {
    setSearchQuery(keyword);
    GetIdeaLeadList();
    resetLoadMore();
  };

  const GetIdeaLeadList = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      const params: I_Get_Idea_Lead_List_Request = {
        DealerCode: userDetails.default_dlr_code,
        FrmDate: '',
        ToDate: asOnDate || '',
        LeadStatus: selectedValue?.value || '',
        SearchKey: keyword || '',
      };
      const res = await ideaLeadListUseCase.execute(params);
      setIdeaLeadList(res.data);
      setIsApiCall(true);
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAsOnDate(moment().format('YYYY-MM-DD'));
    setSelectedValue(null);
    setKeyword('');
    setSearchQuery('');
  };

  const actionButtons = (
    <React.Fragment>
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
    </React.Fragment>
  );

  const filterItems: IFilterItem[] = [
    {
      id: 'Lead Status',
      width: 'half',
      component: (
        <CustomDropdown
          label="Status"
          dataList={leadStatusOptions}
          selectedValue={selectedValue}
          setSelectedValue={setSelectedValue}
          lovValue="status"
          requiredStar={false}
          showLoaderContent={false}
          readOnly={false}
        />
      ),
    },
    {
      id: 'datepicker',
      width: 'half',
      component: (
        <View>
          <CustomDatePicker
            label="Date:"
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

  const gotoMRDetails = (item: GetIdeaLeadListData) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.IdeaLeadMRList,
      params: {
        ideaLead: item,
      },
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Idea Lead List'}
        height={100}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        searchValue={searchQuery}
      />
      {isLoading ? (
        Array.from({length: 5}).map((_, index) => (
          <View key={index} style={{padding: 10}}>
            <ShimmerCard />
          </View>
        ))
      ) : ideaLeadList.length === 0 ? (
        <NoDataFound isApiCall={true} />
      ) : (
        <CustomFlatList
          data={ideaLeadList}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          showShimmer={isLoading}
          shimmerCount={5}
          shimmerComponent={<ShimmerCard />}
          renderItem={({item}) => (
            <IdeaLeadCard item={item} onPressMR={() => gotoMRDetails(item)} />
          )}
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
  gradientContainer: {
    borderRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerIcon: {
    marginRight: 12,
    opacity: 0.85,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.full_white,
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary_tints_bg_10,
    marginRight: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.primary_tints_bg_10,
    textTransform: 'uppercase',
  },
  content: {
    padding: 8,
  },
  singleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.color_dark_gray,
    marginRight: 4,
  },
  value: {
    fontSize: 12,
    color: Colors.textColor,
    flexShrink: 1,
  },
  singleLineColumn: {
    flexDirection: 'column',
    marginBottom: 8,
  },

  labelRow: {
    flexDirection: 'row',
    //alignItems: 'center',
  },
  centeredHeader: {
    //flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredText: {
    color: Colors.full_white,
    fontSize: 15,
    fontWeight: 'bold',
  },
  actionButtonsContainer: {
    marginTop: 12,
  },
  buttonWrapper: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  buttonContainer: {
    flex: 1,
  },
  fixedButton: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: Colors.primary_tints_bg_10,
  },
});

export default IdeaLeadsList;
