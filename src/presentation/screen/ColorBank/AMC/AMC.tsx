import React, {useCallback, useState} from 'react';
import {View, StyleSheet} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {FinYearUseCase} from '../../../../domain/useCases/AMC/FinYearUseCase';
import {AMCRepository} from '../../../../infrastructure/repositories/AMC/AMCRepositorty';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {useFocusEffect} from '@react-navigation/native';
import {IFinYearList} from '../../../../domain/entities/AMC/FinYearList';
import {BookingWiseAMCUseCase} from '../../../../domain/useCases/AMC/BookingWiseAMCUseCase';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {BookingWiseAMCItem} from '../Components/AMC/BookingWiseAMCItem';
import {AmountDetails} from '../Components/AMC/AmountDetails';
import {AmountDetailsShimmer} from '../Components/AMC/AmountDetailsShimmer';
import AMCShimmer from '../Components/AMC/AMCShimmer';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import {useDispatch} from 'react-redux';
import {AppDispatch} from '../../../store';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import {useSelector} from 'react-redux';
import {RootState} from '../../../store/rootReducer';
import {
  IBookingWiseAMCList,
  IAMCAmountDetails,
} from '../../../../domain/entities/AMC/BookingWiseAMCList';
import {DealerAMCConfirmationUseCase} from '../../../../domain/useCases/AMC/DealerAMCConfirmationUseCase';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice';
import {IUpdateDealerAMCConfirmationParams} from '../../../../domain/repositories/IAMCRepository';

const AMC = ({navigation}: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isFinYearCalled, setIsFinYearCalled] = useState(false);
  const [isAMCConfirmationLoading, setIsAMCConfirmationLoading] =
    useState(false);
  const [finYearList, setFinYearList] = useState<IFinYearList[]>([]);
  const [bookingWiseAMCList, setBookingWiseAMCList] = useState<
    IBookingWiseAMCList[]
  >([]);
  const [amountDetails, setAmountDetails] = useState<IAMCAmountDetails[]>([]);
  const [selectedFinYear, setSelectedFinYear] = useState<IFinYearList | null>(
    null,
  );
  const amcRepository = new AMCRepository();
  const finYearUseCase = new FinYearUseCase(amcRepository);
  const bookingWiseAMCUseCase = new BookingWiseAMCUseCase(amcRepository);
  const dealerAMCConfirmationUseCase = new DealerAMCConfirmationUseCase(
    amcRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore} =
    useSearchAndLoadMore(
      bookingWiseAMCList,
      ['cam_booking_id', 'depot_name', 'dealer_name', 'cam_service_type'],
      {
        itemsPerPage: 5,
        initialPage: 1,
      },
    );

  useFocusEffect(
    useCallback(() => {
      getFinYearList();
      return () => {
        setIsApiCall(false);
        setFinYearList([]);
        setSelectedFinYear(null);
        setBookingWiseAMCList([]);
        setAmountDetails([]);
        resetLoadMore();
      };
    }, []),
  );

  const filterItems: IFilterItem[] = [
    {
      id: 'finYear',
      width: 'full',
      component: (
        <CustomDropdown
          label="Fin Year"
          dataList={finYearList}
          selectedValue={selectedFinYear}
          setSelectedValue={(value: IFinYearList | null) => {
            setIsLoading(true);
            setSelectedFinYear(value);
            getBookingWiseAMCList(value);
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

  const getFinYearList = async () => {
    try {
      setIsLoading(true);
      setIsFinYearCalled(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsFinYearCalled(false);
        setIsLoading(false);
        return;
      }
      const finYearList = await finYearUseCase.execute();
      if (finYearList.result && finYearList.result.length > 0) {
        setFinYearList(finYearList.result);
        const currentFinYear = finYearList.result.find(
          (item: IFinYearList) => item.fin_current === 'Y',
        );
        if (currentFinYear) {
          setSelectedFinYear(currentFinYear);
          await getBookingWiseAMCList(currentFinYear);
        } else {
          setIsLoading(false);
        }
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

  const getBookingWiseAMCList = async (finYear: IFinYearList | null) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }
      setIsApiCall(true);
      console.log('finYear', finYear);
      const response = await bookingWiseAMCUseCase.execute({
        dlrCode: userDetails?.default_dlr_code,
        finYear: finYear?.fin_year || '',
      });
      if (response.isValid) {
        setBookingWiseAMCList(response.result || []);
        setAmountDetails(response.amountDetails || []);
      } else {
        setBookingWiseAMCList([]);
        setAmountDetails([]);
      }
    } catch (error: any) {
      console.log('error', error);
      setBookingWiseAMCList([]);
      setAmountDetails([]);
    } finally {
      setIsLoading(false);
      setIsApiCall(false);
    }
  };

  const handleAMCConfirmation = async (amcId: string, flag: string) => {
    try {
      setIsAMCConfirmationLoading(true);

      const params: IUpdateDealerAMCConfirmationParams = {
        AmcId: amcId,
        DealerConfirmationYN: flag,
      };

      const response = await dealerAMCConfirmationUseCase.execute(params);

      if (response.ValidUserYN) {
        if (response.NoOfRecord > 0) {
          CommonToastModel('success', response.Msg, 3000);
          if (selectedFinYear) {
            getBookingWiseAMCList(selectedFinYear);
          }
        } else {
          CommonToastModel('error', response.Msg, 3000);
        }
      } else {
        CommonToastModel(
          'error',
          'Something went wrong. Please try again.',
          3000,
        );
      }
    } catch (error: any) {
      console.log('error', error);
      CommonToastModel(
        'error',
        'Something went wrong. Please try again.',
        3000,
      );
    } finally {
      setIsAMCConfirmationLoading(false);
    }
  };

  const updateDealerAMCConfirmation = (amcId: string, flag: string) => {
    const confirmMessage =
      flag === 'Y'
        ? 'Are you sure you want to confirm this AMC?'
        : 'Are you sure you want to reject this AMC?';
    dispatch(
      showAlertWithCallbacks({
        isVisible: true,
        headerText: 'Confirm Action',
        subHeaderText: confirmMessage,
        confirmActionButtonText: 'Yes',
        skipButtonText: 'No',
        allowSkip: true,
        iconName: 'alert',
        onConfirm: () => {
          handleAMCConfirmation(amcId, flag);
        },
        onSkip: () => {
          dispatch(hideAlert());
        },
      }) as any,
    );
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleModalClose = () => {
    setIsAMCConfirmationLoading(false);
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'AMC'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={true}
        disableLocalSearch={bookingWiseAMCList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <>
          <View style={styles.shimmerContainer}>
            <CustomShimmerEffect
              count={1}
              customComponent={<AMCShimmer />}
              height={350}
              width="100%"
              borderRadius={8}
            />
          </View>
          <AmountDetailsShimmer />
        </>
      ) : (
        <>
          <CustomFlatList
            data={loadMoreData}
            renderItem={({item}) => (
              <BookingWiseAMCItem
                item={item}
                updateDealerAMCConfirmation={updateDealerAMCConfirmation}
                isAMCConfirmationLoading={isAMCConfirmationLoading}
              />
            )}
            keyExtractor={item => item.cam_amc_id}
            contentContainerStyle={styles.listContainer}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            isApiCall={!isLoading && !isApiCall}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={<AMCShimmer />}
            shimmerHeight={350}
            shimmerWidth="100%"
            shimmerBorderRadius={8}
            shimmerCount={1}
          />
          {loadMoreData.length > 0 && (
            <AmountDetails amountDetails={amountDetails} />
          )}
        </>
      )}

      <CustomSubmitModal
        visible={isAMCConfirmationLoading}
        onRequestClose={handleModalClose}
        title="AMC Confirmation"
        subtitle="Please wait while we process your AMC confirmation request"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  listContainer: {
    padding: 10,
    paddingBottom: 100,
  },
  shimmerContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default AMC;
