import React, {useState, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import {Colors} from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import {MultiUserRepository} from '../../../../infrastructure/repositories/MultiUser/MultiUser.repository';
import {MultiUserListUseCase} from '../../../../domain/useCases/MultiUser/MultiUserList.useCase';
import {I_Add_Multi_User_List_Res} from '../../../../domain/repositories/IMultiUsers';
import {MultiUserListEntities} from '../../../../domain/entities/MultiUser/MultiUserList.entities';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CustomFlatList from '../../../components/CustomFlatList';
import UserListComponents from './Components/UserListComponenets';
import MultiUserListShimmer from './Components/MultiUserListShimmer';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import CustomFilters from '../../../components/CustomFilters';
import {AppDispatch, RootState} from '../../../store';
import {useDispatch, useSelector} from 'react-redux';
import {toggleFilter} from '../../../store/reducers/filterSlice';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';

interface MultiUserListProps {
  navigation: any;
}

const MultiUserListData = new MultiUserListUseCase(new MultiUserRepository());

const MultiUserList: React.FC<MultiUserListProps> = ({navigation}) => {
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const {isLoading, userDetails, fetchUserDetails} = useUserDetails();
  const [multiUserList, setMultiUserList] = useState<MultiUserListEntities[]>(
    [],
  );
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [multiUserListLoading, setMultiUserListLoading] =
    useState<boolean>(false);

  useEffect(() => {
    if (!userDetailsData) {
      setMultiUserListLoading(true);
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);

  useEffect(() => {
    if (userDetailsData) {
      getMultiUserList();
    }
  }, [userDetailsData]);

  const {
    searchQuery,
    setSearchQuery,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(multiUserList, ['ReqMobileNo', 'ReqName'], {
    itemsPerPage: 10,
    initialPage: 1,
  });

  const getMultiUserList = async () => {
    setMultiUserListLoading(true);
    try {
      const res: I_Add_Multi_User_List_Res = await MultiUserListData.execute({
        Dlr_Code: userDetailsData.dealerCode,
      });
      console.log(res);
      if (res && res.NoOfRecord > 0) {
        setMultiUserList(res.Data);
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setMultiUserListLoading(false);
    }
  };

  const handleHistory = () => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.AddMultiUser,
    });
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Multi User List'}
        borderRadius={10}
      />
      <CustomFilters
        showOnlyLocalSearch={true}
        showLocalSearch={true}
        disableLocalSearch={multiUserList.length === 0}
        onSearch={handleSearch}
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        searchValue={searchQuery}
      />

      <View style={{padding: 10}}>
        {multiUserListLoading ? (
          <CustomShimmerEffect
            count={5}
            customComponent={<MultiUserListShimmer />}
            height={100}
            width="100%"
            borderRadius={8}
          />
        ) : (
          <CustomFlatList
            data={loadMoreData}
            renderItem={({item}) => (
              <UserListComponents item={item} navigation={navigation} />
            )}
            onEndReached={loadMore}
            contentContainerStyle={{paddingBottom: 200}}
            isApiCall={true}
            hasMore={hasMore}
            showShimmer={true}
            shimmerComponent={<MultiUserListShimmer />}
            shimmerHeight={100}
            shimmerWidth="100%"
            shimmerBorderRadius={8}
            shimmerCount={1}
          />
        )}
      </View>
      <CustomFabButton name="plus" onPress={handleHistory} disabled={false} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: Colors.pageBackground,
  },
});

export default MultiUserList;
