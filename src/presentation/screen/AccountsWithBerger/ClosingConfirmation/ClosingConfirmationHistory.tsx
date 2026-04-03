import React, {useCallback, useState} from 'react';
import {View} from 'react-native';
import {closingConfirmationStyles} from './ClosingConfirmation';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomMonthYearPicker from '../../../components/AllInputs/CustomMonthYearPicker';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {AppDispatch} from '../../../store';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {useFocusEffect} from '@react-navigation/native';
import {Colors, Fonts} from '../../../theme/theme';
import {ClosingConfirmationRepository} from '../../../../infrastructure/repositories/AccountsWithBerger/ClosingConfirmationRepository';
import {ClosingConfirmationHistoryUseCase} from '../../../../domain/useCases/AccountsWithBerger/ClosingConfirmationHistory';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {IGetHistoryParams} from '../../../../domain/repositories/IClosingConfirmationRepository';
import ClosingConfirmationHistoryCard from '../Components/ClosingConfirmation/ClosingConfirmationHistoryCard';
import CustomFlatList from '../../../components/CustomFlatList';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import moment from 'moment';
import ClosingHistoryShimmer from '../Components/ClosingConfirmation/ClosingHistoryShimmer';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

interface HistoryItem {
  RTLR_NAME: string;
  RTLR_CODE: string;
  account_or_bill_to: string;
  O_AMT: string;
  C_AMT: string;
  D_AMT: string;
  AMT: string;
  acceptChecked: boolean;
  declineChecked: boolean;
  declineReason: string;
  confirmed_yn: string;
  total_cc_bill_to?: string;
  total_bill_to?: string;
}

const ClosingConfirmationHistory = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);
  const [historyData, setHistoryData] = useState<HistoryItem[]>([]);
  const closingConfirmationRepository = new ClosingConfirmationRepository();
  const getHistoryUseCase = new ClosingConfirmationHistoryUseCase(
    closingConfirmationRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);

  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    historyData,
    [],
    {
      itemsPerPage: 10,
    },
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({isOpen: true}));
      getHistory();
      resetLoadMore();
      return () => {
        setIsLoading(false);
        setSelectedDate(new Date());
      };
    }, []),
  );

  const handleReset = () => {
    setSelectedDate(new Date());
    setHistoryData([]);
    resetLoadMore();
    getHistory();
  };

  const handleSearch = () => {
    getHistory();
  };

  const getHistory = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        return;
      }
      const params: IGetHistoryParams = {
        DealerCode: userDetails.default_dlr_code,
        Year: moment(selectedDate).format('YYYY'),
        Month: moment(selectedDate).format('MM'),
      };
      const response = await getHistoryUseCase.execute(params);
      const items = response?.Items || [];
      if (items.length > 0) {
        const mapped = items.map((item: any) => ({
          ...item,
          acceptChecked: item.cc_accept_yn === 'Y',
          declineChecked: item.cc_accept_yn === 'N',
          declineReason: item.cc_reason || '',
        }));
        setHistoryData(mapped);
      } else {
        setHistoryData([]);
      }
    } catch (error) {
      console.log(error);
      setHistoryData([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoToBillTo = (item: HistoryItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ClosingCofirmationBillToDetails,
      params: {
        confirmationItem: item,
        selectedDate: selectedDate,
      },
    });
  };

  const renderHistoryCard = ({
    item,
    index,
  }: {
    item: HistoryItem;
    index: number;
  }) => (
    <ClosingConfirmationHistoryCard
      item={item}
      index={index}
      onGoToBillTo={handleGoToBillTo}
    />
  );

  const filterItems: IFilterItem[] = [
    {
      id: 'monthYear',
      width: 'full',
      component: (
        <CustomMonthYearPicker
          value={selectedDate}
          onChange={setSelectedDate}
          minimumDate={new Date(2001, 0)}
          maximumDate={new Date(2030, 11)}
          placeholder="Select Month & Year"
          requiredStar={true}
          disabled={false}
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
    <View style={closingConfirmationStyles.mainContainer}>
      <CustomInnerPageHeader
        headerTitle="Closing Confirmation History"
        navigation={navigation}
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
        <View style={{marginHorizontal: 14, marginTop: 10}}>
          <CustomShimmerEffect
            count={1}
            customComponent={<ClosingHistoryShimmer />}
            height={400}
            width="100%"
            borderRadius={10}
          />
        </View>
      ) : (
        <View style={closingConfirmationStyles.listContainer}>
          <CustomFlatList
            data={loadMoreData}
            renderItem={renderHistoryCard}
            keyExtractor={(item, index) => item.RTLR_CODE + index.toString()}
            onEndReached={loadMore}
            onEndReachedThreshold={0.2}
            hasMore={hasMore}
            contentContainerStyle={closingConfirmationStyles.content}
            showShimmer={true}
            shimmerComponent={<ClosingHistoryShimmer />}
            shimmerHeight={400}
            shimmerWidth="100%"
            shimmerBorderRadius={10}
            shimmerCount={1}
            showsVerticalScrollIndicator={true}
            nestedScrollEnabled={false}
          />
        </View>
      )}
    </View>
  );
};

export default ClosingConfirmationHistory;
