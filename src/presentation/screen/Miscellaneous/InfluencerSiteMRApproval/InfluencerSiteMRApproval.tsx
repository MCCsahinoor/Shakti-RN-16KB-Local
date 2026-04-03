import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { InfluencerSiteApprovalRepository } from '../../../../infrastructure/repositories/InfluencerSiteApproval/InfluencerSiteApprovalRepository';
import { ISiteMaterialReqApprovalParams } from '../../../../domain/repositories/IInfluencerSiteApprovalRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { useFocusEffect } from '@react-navigation/native';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { Colors } from '../../../theme/theme';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import InfluencerSiteApprovalItemShimmer from '../InfluencerSiteApproval/Components/InfluencerSiteApprovalItemShimmer';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomSubmitModal from '../../../components/CustomSubmitModal';
import { SiteMaterialReqApprovalGetListUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/SiteMaterialReqApprovalGetListUseCase';
import { SiteMaterialReqApprovalItem } from '../../../../domain/entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';
import InfluencerSiteMRApprovalItem from './Components/InfluencerSiteMRApprovalItem';
import InfluencerSiteMRApprovalItemShimmer from './Components/InfluencerSiteMRApprovalItemShimmer';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const InfluencerSiteMRApproval = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [influencerSiteApprovalList, setInfluencerSiteApprovalList] = useState<
    SiteMaterialReqApprovalItem[]
  >([]);
  const [statusList, setStatusList] = useState<any[]>([
    {
      lovCode: 'P',
      lovDesc: 'Pending',
    },
    {
      lovCode: 'A',
      lovDesc: 'Approved',
    },
    {
      lovCode: 'M',
      lovDesc: 'Mismatched',
    },
  ]);
  const [selectedStatus, setSelectedStatus] = useState<any>(null);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const siteMaterialReqApprovalGetListUseCase =
    new SiteMaterialReqApprovalGetListUseCase(
      new InfluencerSiteApprovalRepository(),
    );
  const [isApiCall, setIsApiCall] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    searchQuery,
    setSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    influencerSiteApprovalList,
    ['CustomerName', 'CustomerPhone', 'SiteName', 'SiteLocation'],
    { itemsPerPage: 5, initialPage: 1 },
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(setFilter({ isOpen: true }));
      return () => {
        setIsApiCall(false);
        setSelectedStatus(null);
        setInfluencerSiteApprovalList([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const getInfluencerSiteMRApprovalList = async () => {
    try {
      if (!selectedStatus) {
        CommonToastModel('error', 'Please select status', 3000);
        return;
      }
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return false;
      }
      const params: ISiteMaterialReqApprovalParams = {
        Dlr_Code: userDetails.default_dlr_code,
        mrStatus: selectedStatus?.lovCode || '',
      };
      const response = await siteMaterialReqApprovalGetListUseCase.execute(
        params,
      );
      if (response.SiteMaterialReqApprovalList.length > 0) {
        setInfluencerSiteApprovalList(response.SiteMaterialReqApprovalList);
      } else {
        setInfluencerSiteApprovalList([]);
      }
      console.log('response:', response);
      resetLoadMore();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedStatus(null);
    setInfluencerSiteApprovalList([]);
    setIsApiCall(false);
    resetLoadMore();
    resetSearch();
    setSelectedStatus(null);
  };

  const handleSearch = () => {
    getInfluencerSiteMRApprovalList();
  };

  const handleLocalSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  const goToMRList = (item: SiteMaterialReqApprovalItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.InfluencerSiteMRList,
      params: { ApprovalItem: item, MRStatus: selectedStatus?.lovCode },
    });
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'Status',
      width: 'full',
      component: (
        <CustomDropdown
          label="Status"
          dataList={statusList}
          selectedValue={selectedStatus}
          setSelectedValue={setSelectedStatus}
          lovValue={'lovDesc'}
          requiredStar={true}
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
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Influencer Site MR Approval'}
        borderRadius={10}
      />
      <CustomFilters
        filterItems={filterItems}
        actionButtons={actionButtons}
        showLocalSearch={true}
        showOnlyLocalSearch={false}
        disableLocalSearch={influencerSiteApprovalList.length === 0}
        onSearch={handleLocalSearch}
        searchValue={searchQuery}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        title="Search Filters"
      />
      {isLoading ? (
        <View style={{ marginHorizontal: 10, marginTop: 10 }}>
          <CustomShimmerEffect
            count={3}
            customComponent={<InfluencerSiteMRApprovalItemShimmer />}
            height={350}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <InfluencerSiteMRApprovalItem item={item} onPress={goToMRList} />
          )}
          keyExtractor={(item, index) => index.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          shimmerComponent={<InfluencerSiteMRApprovalItemShimmer />}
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
});

export default InfluencerSiteMRApproval;
