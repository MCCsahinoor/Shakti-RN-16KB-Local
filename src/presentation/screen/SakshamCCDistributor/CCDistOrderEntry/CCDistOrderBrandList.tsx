import { View, Text, StyleSheet, Dimensions } from 'react-native';
import React, { useCallback, useState } from 'react';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { CCDistProductCatgItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import { CCDistOrderEntryDetailItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailItem.entities';
import { CCDistMappingListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { useFocusEffect } from '@react-navigation/native';
import { ProductBrandGetUseCase } from '../../../../domain/useCases/SakshamCCDistributor/ProductBrandGetUseCase';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { IProductBrandGetParams } from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import { CCDistProductBrandItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductBrandResponse.entities';
import CustomFlatList from '../../../components/CustomFlatList';
import CCDistOrderCategoryShimmer from '../Components/CCDistOrderEntry/CCDistOrderCategoryShimmer';
import OrderBrandItem from '../Components/CCDistOrderEntry/OrderBrandItem';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';

interface CCDistOrderBrandListProps {
  navigation: any;
  route: {
    params: {
      catg_data: CCDistProductCatgItem;
      retailer: CCDistMappingListItem;
      cartArray: CCDistOrderEntryDetailItem[];
      ccUnserviced: boolean;
      oh_id: number;
    };
  };
}

const CCDistOrderBrandList = ({
  navigation,
  route,
}: CCDistOrderBrandListProps) => {
  const { catg_data, retailer, cartArray, ccUnserviced, oh_id } =
    route.params || {};
  const [brandList, setBrandList] = useState<CCDistProductBrandItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    brandList,
    [],
    {
      itemsPerPage: 21,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const productBrandGetUseCase = new ProductBrandGetUseCase(
    ccdistOrderEntryRepository,
  );

  useFocusEffect(
    useCallback(() => {
      if (catg_data) GetProductBrands();
      return () => {
        resetLoadMore();
      };
    }, [catg_data]),
  );

  const GetProductBrands = async () => {
    setIsApiCall(true);
    setIsLoading(true);
    const params: IProductBrandGetParams = {
      cat_id: catg_data.OecId.toString(),
      url: '',
    };
    try {
      const response = await productBrandGetUseCase.execute(params);
      setBrandList(response.BrandList || []);
    } catch (error) {
      console.log('error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToProductList = (brand: CCDistProductBrandItem) => {
    navigation.navigate('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CCDistOrderProductList,
      params: {
        catg_data: catg_data,
        brand: brand,
        retailer: retailer,
        cartArray: cartArray,
        ccUnserviced: ccUnserviced,
        oh_id: oh_id,
      },
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={`Brands`}
        borderRadius={10}
      />
      <View style={styles.contentContainer}>
        <View style={styles.sectionContainer}>
          <View style={styles.sectionTitleContainer}>
            <LinearGradient
              colors={[Colors.primary_tints_bg_1, Colors.primary_shades_bg_5]}
              style={styles.sectionTitleGradient}>
              <View style={styles.sectionTitleWrapper}>
                <View style={styles.sectionTitleAccent} />
                <Text style={styles.sectionTitle}>{catg_data?.OecDesc}</Text>
                <View style={styles.sectionTitleIcon}>
                  <Icon
                    name="layers-outline"
                    size={20}
                    color={Colors.full_white}
                  />
                </View>
              </View>
            </LinearGradient>
          </View>
          {isLoading ? (
            <CCDistOrderCategoryShimmer />
          ) : (
            <CustomFlatList
              data={loadMoreData}
              numColumns={3}
              renderItem={({ item }) => (
                <OrderBrandItem item={item} onPress={goToProductList} />
              )}
              contentContainerStyle={styles.brandList}
              showsVerticalScrollIndicator={false}
              showShimmer={false}
              isApiCall={isApiCall}
              hasMore={hasMore}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
            />
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    padding: 10,
  },
  sectionContainer: {
    marginBottom: 10,
  },
  sectionTitleContainer: {
    marginBottom: 10,
  },
  sectionTitleGradient: {
    borderRadius: 12,
  },
  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
  },
  sectionTitleAccent: {
    width: 4,
    height: 28,
    borderRadius: 2,
    backgroundColor: Colors.full_white,
    marginRight: 14,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 13,
    color: Colors.full_white,
    letterSpacing: 0.5,
    fontFamily: Fonts.PoppinsSemiBold,
    lineHeight: 20,
  },
  sectionTitleIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.full_white + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandList: {
    paddingBottom: 120,
  },
});

export default CCDistOrderBrandList;
