import React, { useCallback, useEffect, useState } from 'react';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { ConsumerSamplingRepository } from '../../../infrastructure/repositories/ConsumerSampling/ConsumerSampling.repository';
import { ConsumerSamplingListUseCase } from '../../../domain/useCases/ConsumerSampling/ConsumerSamplingList.useCase';
import { PremiumRetailsContractorRepository } from '../../../infrastructure/repositories/PremiumRetailsContractor/PremiumRetailsContractor.repository';
import { PremiumRetailsContractorUseCase } from '../../../domain/useCases/PremiumRetailsContractor/PremiumRetailsContractor.useCase';
import { Dimensions, Text, View } from 'react-native';
import CustomSwitchBox from '../../components/AllInputs/CustomSwitchBox';
import CustomFilters from '../../components/CustomFilters';
import { AppDispatch } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/rootReducer';
import { useSearchAndLoadMore } from '../../hooks/useSearchAndLoadMore';
import { toggleFilter } from '../../store/reducers/filterSlice';
import { IPremiumRetailsContractorRes } from '../../../domain/repositories/IPremiumRetailsContractorRepository';
import CustomFlatList from '../../components/CustomFlatList';
import ListShimmer from '../ConsumerSampling/Components/loader';
import RPCListCard from './Componenets/RPCListCard';
import { CurrentListEntity } from '../../../domain/entities/PremiumRetailsContractor/currentList.entities';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import RPCPendingListCard from './Componenets/RPCPendingListCard';
import { useFocusEffect } from '@react-navigation/native';
import { PendingListEntity } from '../../../domain/entities/PremiumRetailsContractor/pendingList.entities';

const premiumRetailsContractorUseCase = new PremiumRetailsContractorUseCase(
  new PremiumRetailsContractorRepository(),
);

interface PremierRetailContractorProps {
  navigation: any;
}

export const PremierRetailContractor: React.FC<
  PremierRetailContractorProps
> = ({ navigation }) => {
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [selectedSegment, setSelectedSegment] =
    useState<string>('pending_list');
  const [premiumRetailsContractorAllData, setPremiumRetailsContractorAllData] =
    useState<IPremiumRetailsContractorRes | null>(null);
  const [
    premiumRetailsContractorListData,
    setPremiumRetailsContractorListData,
  ] = useState<any>([]);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    premiumRetailsContractorListData,
    ['painter_mobile', 'painter_name', 'region', 'depot', 'painter_code'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );
  const [isApiCall, setIsApiCall] = useState<boolean>(false);

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  // useEffect(() => {
  //     if (userDetailsData && userDetailsData.default_dlr_code) {
  //         getPremiumRetailsContractorList();
  //     }
  // }, [userDetailsData]);

  useFocusEffect(
    useCallback(() => {
      if (userDetailsData && userDetailsData.default_dlr_code) {
        console.log(userDetailsData, 'userDetailsData <<<<<');
        getPremiumRetailsContractorList();
      }
      return () => {
        setPremiumRetailsContractorAllData(null);
        setPremiumRetailsContractorListData([]);
        resetSearch();
      };
    }, [userDetailsData]),
  );

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const handleSwitchPress = (value: string) => {
    setSelectedSegment(value);
    setPremiumRetailsContractorListData([]);
    if (
      premiumRetailsContractorAllData &&
      premiumRetailsContractorAllData.pendingList &&
      premiumRetailsContractorAllData.pendingList.length > 0 &&
      value === 'pending_list'
    ) {
      setPremiumRetailsContractorListData(
        premiumRetailsContractorAllData.pendingList,
      );
    } else if (
      premiumRetailsContractorAllData &&
      premiumRetailsContractorAllData.currentList &&
      premiumRetailsContractorAllData.currentList.length > 0 &&
      value === 'current_list'
    ) {
      setPremiumRetailsContractorListData(
        premiumRetailsContractorAllData.currentList,
      );
    }
  };

  const getPremiumRetailsContractorList = async () => {
    try {
      setIsApiCall(true);
      const res = await premiumRetailsContractorUseCase.execute({ dealerCode: userDetailsData.default_dlr_code });
      if (res) {
        setPremiumRetailsContractorAllData(res);
        setPremiumRetailsContractorListData(res.pendingList);
      } else {
        setPremiumRetailsContractorListData([]);
        setPremiumRetailsContractorAllData(null);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 5000);
    } finally {
      setIsApiCall(false);
    }
  };

  const handleAcceptReject = (isSuccess: boolean) => {
    if (isSuccess) {
      getPremiumRetailsContractorList();
    }
  };

  if (isApiCall) {
    return (
      <React.Fragment>
        <CustomPageHeader
          navigation={navigation}
          headerTitle={'Premium Retail Contractor'}
          borderRadius={10}
        />
        <View style={{ padding: 10 }}>
          <CustomShimmerEffect
            count={1}
            height={80}
            width="100%"
            borderRadius={8}
          />
          <ListShimmer />
          <ListShimmer />
          <ListShimmer />
        </View>
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Premium Retail Contractor'}
        borderRadius={10}
      />
      <CustomFilters
        showOnlyLocalSearch={true}
        showLocalSearch={true}
        disableLocalSearch={premiumRetailsContractorListData.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        searchValue={searchQuery}
      />
      <View style={{ paddingHorizontal: 10, paddingVertical: 10 }}>
        <CustomSwitchBox
          defaultTrue={false}
          onPress={handleSwitchPress}
          boxheight={40}
          fontSize={13}
          disabled={false}
          options={[
            { title: 'Pending List', value: 'pending_list' },
            { title: 'Current List', value: 'current_list' },
          ]}
          selectedValue={selectedSegment}
        />
      </View>
      <View
        style={{
          padding: 10,
          marginBottom: Dimensions.get('window').height * 0.27,
        }}>
        <CustomFlatList
          data={loadMoreData as (PendingListEntity | CurrentListEntity)[]}
          renderItem={({ item }) =>
            selectedSegment === 'pending_list' ? (
              <RPCPendingListCard
                item={item as PendingListEntity}
                navigation={navigation}
                dlr_code={userDetailsData.default_dlr_code}
                isSuccessAcceptAndReject={handleAcceptReject}
              />
            ) : (
              <RPCListCard
                item={item as CurrentListEntity}
                navigation={navigation}
              />
            )
          }
          onEndReached={loadMore}
          isApiCall={!isApiCall}
          hasMore={hasMore}
          showShimmer={true}
          shimmerComponent={<ListShimmer />}
          shimmerHeight={350}
          shimmerWidth="100%"
          shimmerBorderRadius={8}
          shimmerCount={1}
        />
      </View>
    </React.Fragment>
  );
};

export default PremierRetailContractor;
