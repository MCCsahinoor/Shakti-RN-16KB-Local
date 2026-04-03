import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { DashboardRepository } from '../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { SubDlrAccountStatusUseCase } from '../../../domain/useCases/Dashboard/SubDlrAccountStatus.useCase';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { IAccountStatusCredentials } from '../../../domain/repositories/IDashboardRepository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { Colors } from '../../theme/theme';
import CustomFilters from '../../components/CustomFilters';
import { AppDispatch, RootState } from '../../store';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchAndLoadMore } from '../../hooks/useSearchAndLoadMore';
import { toggleFilter } from '../../store/reducers/filterSlice';
import CustomFlatList from '../../components/CustomFlatList';
import ListShimmer from '../ConsumerSampling/Components/loader';
import StatusDetailsCard from './Componenets.tsx/StatusDetailsCard';
import { GroupedACSummary } from '../../../domain/entities/Dashboard/SubDlrAccountStatus.entities';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';

const SubDlrAccountStatusData = new SubDlrAccountStatusUseCase(
  new DashboardRepository(),
);

const StatusDetailsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const [AccountDetailsLoading, setAccountDetailsLoading] =
    useState<boolean>(false);
  const [accountStatusDataAll, setAccountStatusDataAll] = useState<any>([]);
  const {
    searchQuery,
    setSearchQuery,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    accountStatusDataAll,
    ['RTLR_NAME', 'RTLR_CODE', 'DLR_CODE'],
    {
      itemsPerPage: 10,
      initialPage: 1,
    },
  );

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useEffect(() => {
    setAccountDetailsLoading(true);
    getAccountStatus(); // ACCOUNT STATUS API CALL
  }, [userDetailsData]);

  const getAccountStatus = async () => {
    // setAccountDetailsLoading(true);
    if (userDetailsData) {
      console.log(userDetailsData);
      try {
        const data: IAccountStatusCredentials = {
          dealerCode: userDetailsData.default_dlr_code,
          // dealerCode: '64326',
        };
        const details = await SubDlrAccountStatusData.execute(data);
        if (details && details.data && details.NoOfRecord > 0) {
          console.log(details.data.summary);
          setAccountStatusDataAll(details.data.summary);
        } else {
          setAccountStatusDataAll([]);
        }
        console.log(details);
      } catch (error: any) {
        CommonToastModel('error', error.message, 5000);
        return null;
      } finally {
        setAccountDetailsLoading(false);
      }
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <React.Fragment>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Account Status'}
        borderRadius={10}
      />
      <View style={styles.container}>
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={accountStatusDataAll.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          searchValue={searchQuery}
        />

        <View
          style={{
            padding: 10,
            paddingTop: 10,
            marginBottom: Dimensions.get('window').height * 0.05,
          }}>
          {AccountDetailsLoading ? (
            <CustomShimmerEffect
              count={5}
              height={180}
              width="100%"
              borderRadius={8}
            />
          ) : (
            <CustomFlatList
              data={loadMoreData}
              renderItem={({ item }) => (
                <StatusDetailsCard
                  item={item as GroupedACSummary}
                  navigation={navigation}
                />
              )}
              onEndReached={loadMore}
              isApiCall={!AccountDetailsLoading}
              hasMore={hasMore}
              showShimmer={true}
              shimmerComponent={<ListShimmer />}
              shimmerHeight={350}
              shimmerWidth="100%"
              shimmerBorderRadius={8}
              shimmerCount={1}
            />
          )}
        </View>
      </View>
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default StatusDetailsScreen;
