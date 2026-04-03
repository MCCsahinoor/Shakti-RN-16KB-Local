import { View } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import React, { useCallback, useState } from 'react';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { SalesTeamRepository } from '../../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import { GetSalesTeamListUseCase } from '../../../../domain/useCases/SalesTeam/SalesTeamList.Use.Case';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import { useFocusEffect } from '@react-navigation/native';
import CustomFilters from '../../../components/CustomFilters';
import CustomFlatList from '../../../components/CustomFlatList';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../../../store';
import { RootState } from '../../../store/rootReducer';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import SalesTeamItem from './Components/SalesTeamItem';
import SalesTeamListShimmer from './Components/SalesTeamListShimmer';

const SalesTeamList: React.FC<any> = ({ navigation, route }: any) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const salesTeamRepository = new SalesTeamRepository();
  const SalesTeamUseCase = new GetSalesTeamListUseCase(salesTeamRepository);
  const [salesTeamList, setsalesTeamLList] = useState<any>([]);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const {
    searchQuery: localSearchQuery,
    setSearchQuery: setLocalSearchQuery,
    resetSearch,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(salesTeamList, ['dst_staff_name', 'dst_mobile'], {
    itemsPerPage: 10,
    initialPage: 1,
  });

  useFocusEffect(
    useCallback(() => {
      fetchSalesTeamList();
      return () => {
        setIsApiCall(false);
        setIsLoading(false);
        setsalesTeamLList([]);
        resetLoadMore();
        resetSearch();
      };
    }, []),
  );

  const goToSalesTeamDetails = (dst_id: string) => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SalesDetailsTeamList,
      params: { dst_id },
    });
  };

  const fetchSalesTeamList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const salesTeamData = await SalesTeamUseCase.execute({
        UserId: userDetails.userId,
      });
      setsalesTeamLList(salesTeamData.data || []);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setLocalSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={{ flex: 1 }}>
      <CustomPageHeader
        headerTitle={'Sales Team List'}
        navigation={navigation}
        height={100}
      />
      {salesTeamList.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={salesTeamList.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          searchValue={localSearchQuery}
        />
      )}
      {isLoading ? (
        <SalesTeamListShimmer items={8} />
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }: any) => (
            <SalesTeamItem
              item={item}
              onPress={() => goToSalesTeamDetails(item.dst_id)}
            />
          )}
          keyExtractor={(item: any, index: number) =>
            String(item?.dst_id ?? index)
          }
          contentContainerStyle={{ paddingBottom: 30, paddingHorizontal: 0 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          hasMore={hasMore}
          isApiCall={isApiCall}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerComponent={<SalesTeamListShimmer items={1} />}
          shimmerHeight={120}
          shimmerWidth={'100%'}
          shimmerBorderRadius={14}
          shimmerCount={1}
        />
      )}
      <CustomFabButton onPress={() => goToSalesTeamDetails('0')} name="plus" />
    </View>
  );
};

export default SalesTeamList;
