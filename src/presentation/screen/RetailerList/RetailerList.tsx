import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import CustomFilters from '../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../store';
import { toggleFilter } from '../../store/reducers/filterSlice';
import { useSearchAndLoadMore } from '../../hooks/useSearchAndLoadMore';
import CustomFlatList from '../../components/CustomFlatList';
import RetailerListItems from './Components/RetailerListItems';
import { RetailerList as RetailerListEntity } from '../../../domain/entities/Dashboard/RetailerList.entities';

interface RetailerListProps {
  route?: {
    params: {
      retailerList: RetailerListEntity[];
    };
  };
  navigation: any;
}

const RetailerList: React.FC<RetailerListProps> = ({ route, navigation }) => {
  const retailerList = route?.params?.retailerList || [];
  const [retailerListData, setRetailerListData] = useState<
    RetailerListEntity[]
  >([]);
  const dispatch = useDispatch<AppDispatch>();
  const { isOpen } = useSelector((state: RootState) => state.filter);

  const {
    searchQuery,
    setSearchQuery,
    loadMoreData,
    hasMore,
    loadMore,
    resetLoadMore,
  } = useSearchAndLoadMore(
    retailerListData,
    ['RTLR_NAME', 'DEPOT_CODE', 'RTLR_CODE'],
    {
      itemsPerPage: 50,
      initialPage: 1,
    },
  );

  useEffect(() => {
    setRetailerListData(retailerList);

    return () => {
      setRetailerListData([]);
    };
  }, [retailerList]);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    resetLoadMore();
  };

  return (
    <View style={styles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Retailer List'}
        borderRadius={10}
      />
      {retailerListData.length > 0 && (
        <CustomFilters
          showOnlyLocalSearch={true}
          showLocalSearch={true}
          disableLocalSearch={retailerListData.length === 0}
          onSearch={handleSearch}
          isOpen={isOpen}
          onToggle={() => dispatch(toggleFilter())}
          searchValue={searchQuery}
        />
      )}
      <View
        style={{
          padding: 10,
          marginBottom: Dimensions.get('window').height * 0.18,
        }}>
        <CustomFlatList
          data={loadMoreData}
          renderItem={({ item }) => (
            <RetailerListItems item={item} navigation={navigation} />
          )}
          onEndReached={loadMore}
          isApiCall={true}
          hasMore={hasMore}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F2F5FC',
  },
});

export default RetailerList;
