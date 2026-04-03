import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useCallback, useState } from 'react';
import { Colors } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { SiteMaterialReqApprovalItem } from '../../../../domain/entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';
import { InfluencerSiteApprovalRepository } from '../../../../infrastructure/repositories/InfluencerSiteApproval/InfluencerSiteApprovalRepository';
import { GetMaterialReqListUseCase } from '../../../../domain/useCases/InfluencerSiteApproval/GetMaterialReqListUseCase';
import { useFocusEffect } from '@react-navigation/native';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { IGetMaterialReqListParams } from '../../../../domain/repositories/IInfluencerSiteApprovalRepository';
import { MaterialReqListItem } from '../../../../domain/entities/InfluencerSiteApproval/MaterialReqListResponse.entities';
import InfluencerSiteMRApprovalItem from './Components/InfluencerSiteMRApprovalItem';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import InfluencerSiteMRListRow from './Components/InfluencerSiteMRListRow';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

const InfluencerSiteMRList = ({
  navigation,
  route,
}: {
  navigation: any;
  route: any;
}) => {
  const {
    ApprovalItem,
    MRStatus,
  }: { ApprovalItem: SiteMaterialReqApprovalItem; MRStatus: string } =
    route.params || {};
  const getMaterialReqListUseCase = new GetMaterialReqListUseCase(
    new InfluencerSiteApprovalRepository(),
  );
  const getUserDetailsUseCase = new GetUserDetailsUseCase(new AuthRepository());
  const [materialReqList, setMaterialReqList] = useState<MaterialReqListItem[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);

  const { loadMoreData, hasMore, loadMore, resetLoadMore } =
    useSearchAndLoadMore<MaterialReqListItem>(materialReqList, [], {
      itemsPerPage: 10,
      initialPage: 1,
      onlyLoadMore: true,
    });

  useFocusEffect(
    useCallback(() => {
      getMaterialReqList();
      return () => {
        resetLoadMore();
      };
    }, []),
  );

  const getMaterialReqList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails || !ApprovalItem) {
        return;
      }
      const params: IGetMaterialReqListParams = {
        Dlr_Code: userDetails.default_dlr_code,
        LeadId: ApprovalItem.SmId.toString(),
      };
      const response = await getMaterialReqListUseCase.execute(params);
      if (response.MaterialReqList.length > 0) {
        setMaterialReqList(response.MaterialReqList);
      } else {
        setMaterialReqList([]);
      }
      console.log('MaterialReqList: ', response);
      resetLoadMore();
    } catch (error) {
      console.log(error);
      setMaterialReqList([]);
    } finally {
      setIsLoading(false);
      setIsApiCall(false);
    }
  };

  const goToMRDtls = (item: MaterialReqListItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.InfluencerSiteMRDetails,
      params: { MRItem: item, MRStatus: MRStatus, ApprovalItem: ApprovalItem },
    });
  };

  const renderRow = ({ item }: { item: MaterialReqListItem }) => {
    return (
      <InfluencerSiteMRListRow item={item} onPress={() => goToMRDtls(item)} />
    );
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'MR List'}
        borderRadius={10}
      />

      {!!ApprovalItem && (
        <View style={{ marginHorizontal: 10, marginTop: 10 }}>
          <InfluencerSiteMRApprovalItem
            item={ApprovalItem}
            hideNavigateIcon={true}
          />
        </View>
      )}

      {isLoading ? (
        <View style={{ marginHorizontal: 10 }}>
          <CustomShimmerEffect
            count={4}
            height={50}
            width="100%"
            borderRadius={8}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={renderRow}
          keyExtractor={(item: any, index: number) => `${item.LmmId}-${index}`}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          showShimmer={true}
        />
      )}
    </View>
  );
};

export default InfluencerSiteMRList;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 16,
  },
});
