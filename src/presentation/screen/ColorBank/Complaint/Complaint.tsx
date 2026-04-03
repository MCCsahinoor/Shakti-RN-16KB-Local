import React, { useCallback, useState, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import { Colors } from '../../../theme/theme';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { RootState } from '../../../store/rootReducer';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import {
  IGetCBMachineListParams,
  IGetComplaintOpenCallListParams,
} from '../../../../domain/repositories/IComplaintRepository';
import ComplaintRepository from '../../../../infrastructure/repositories/Complaint/ComplaintRepository';
import { CBMachineListUseCase } from '../../../../domain/useCases/Complaint/CBMachineListUseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { ComplaintOpenCallListUseCase } from '../../../../domain/useCases/Complaint/ComplaintOpenCallListUseCase';
import { useFocusEffect } from '@react-navigation/native';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import ComplaintShimmer from '../Components/Complaint/ComplaintShimmer';
import ComplaintItem from '../Components/Complaint/ComplaintItem';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const Complaint = ({ navigation }: any) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [complaintList, setComplaintList] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState('new');
  const complaintRepository = new ComplaintRepository();
  const cbmachineListUseCase = new CBMachineListUseCase(complaintRepository);
  const complaintOpenCallListUseCase = new ComplaintOpenCallListUseCase(
    complaintRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    complaintList,
    ['dealer_name', 'bk_booking_id', 'ComplaintId'],
    {
      itemsPerPage: 5,
      initialPage: 1,
    },
  );

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      changeHappens(selectedType.toUpperCase());
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setComplaintList([]);
        resetLoadMore();
        resetSearch();
      };
    }, [selectedType]),
  );

  const filterItems: IFilterItem[] = useMemo(
    () => [
      {
        id: 'status',
        width: 'full',
        component: (
          <CustomSwitchBox
            defaultTrue={false}
            onPress={(value: string) => {
              setIsLoading(true);
              setSelectedType(value);
              changeHappens(value.toUpperCase());
            }}
            boxheight={40}
            fontSize={13}
            disabled={false}
            options={[
              { title: 'NEW', value: 'new' },
              { title: 'OPEN', value: 'open' },
              { title: 'CLOSED', value: 'closed' },
            ]}
            selectedValue={selectedType}
          />
        ),
      },
    ],
    [selectedType],
  );

  const changeHappens = async (type: string) => {
    const userDetails = await getUserDetailsUseCase.execute();
    if (!userDetails) {
      setIsLoading(false);
      return;
    }

    try {
      setIsApiCall(true);
      let response;

      if (type === 'NEW' || type === 'CLOSED') {
        const params: IGetCBMachineListParams = {
          dlrCode: userDetails.default_dlr_code,
        };
        response = await cbmachineListUseCase.execute(params);
      } else {
        const params: IGetComplaintOpenCallListParams = {
          dlrCode: userDetails.default_dlr_code,
        };
        response = await complaintOpenCallListUseCase.execute(params);
      }

      if (response && response.result) {
        setComplaintList(response.result);
      } else {
        setComplaintList([]);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
      setComplaintList([]);
    } finally {
      setIsLoading(false);
      setIsApiCall(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleAction = (item: any) => {
    if (selectedType.toUpperCase() === 'NEW') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.AddComplaint,
        params: { Complaint: item },
      });
    } else if (selectedType.toUpperCase() === 'OPEN') {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.TrackComplaint,
        params: { Complaint: item },
      });
    } else {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.ComplaintDetails,
        params: { Complaint: item },
      });
    }
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Complaint'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        showLocalSearch={true}
        disableLocalSearch={complaintList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
        searchValue={searchQuery}
      />
      {isLoading ? (
        <View style={styles.shimmerContainer}>
          <CustomShimmerEffect
            count={3}
            customComponent={<ComplaintShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <ComplaintItem
              item={item}
              type={selectedType.toUpperCase()}
              onActionPress={() => handleAction(item)}
              hideButton={item.amc_status.toUpperCase() === "NON AMC"}
            />
          )}
          keyExtractor={item => item.ComplaintId || item.bk_booking_id}
          contentContainerStyle={styles.listContainer}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          isApiCall={!isLoading && !isApiCall}
          hasMore={hasMore}
          showShimmer={true}
          shimmerComponent={<ComplaintShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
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
    padding: 10,
  },
  shimmerContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default Complaint;
