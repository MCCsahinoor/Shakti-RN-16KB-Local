import { StyleSheet, View, Text } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { GetStockBrandListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetStockBrandListUseCase';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { useCallback, useState } from 'react';
import { StockCatListItem } from '../../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import { DistributorListItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import { useFocusEffect } from '@react-navigation/native';
import { StockBrandListItem } from '../../../../domain/entities/SakshamCCDistributor/StockBrandListResponse.entities';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import CustomFlatList from '../../../components/CustomFlatList';
import CCDistOrderCategoryShimmer from '../Components/CCDistOrderEntry/CCDistOrderCategoryShimmer';
import OrderBrandItem from '../Components/CCDistOrderEntry/OrderBrandItem';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../theme/theme';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';

const SakshamInvoiceBrands = ({ navigation, route }: any) => {
  const {
    category,
    distributor,
    retailer,
    unservicedInvoice,
  }: {
    category: StockCatListItem;
    distributor: DistributorListItem;
    retailer: BillingInfoRetailerItem;
    unservicedInvoice: boolean;
  } = route.params;
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [stockBrandList, setStockBrandList] = useState<StockBrandListItem[]>(
    [],
  );
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    stockBrandList,
    [],
    {
      itemsPerPage: 21,
      initialPage: 1,
      onlyLoadMore: true,
    },
  );
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getStockBrandListUseCase = new GetStockBrandListUseCase(
    sakshamCreateInvoiceRepository,
  );

  useFocusEffect(
    useCallback(() => {
      if (category) getStockBrandList();
      return () => {
        resetLoadMore();
      };
    }, [category]),
  );

  const getStockBrandList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const res = await getStockBrandListUseCase.execute({
        cat_id: category.OecId.toString(),
      });
      console.log('BrandList: ', res.StockBrandList);
      setStockBrandList(res.StockBrandList);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToProductList = (brand: StockBrandListItem) => {
    navigation.navigate(COMMON_APP_ROUTE_NAME.SakshamInvoiceProducts, {
      category: category,
      brand: brand,
      distributor: distributor,
      retailer: retailer,
      unservicedInvoice: unservicedInvoice,
    });
  };

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Brands'}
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
                <Text style={styles.sectionTitle}>{category?.OecDesc}</Text>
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
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  sectionTitleGradient: {
    borderRadius: 12,
    shadowColor: Colors.primary_shades_bg,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 12,
  },
  sectionTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
  },
  sectionTitleAccent: {
    width: 4,
    height: 28,
    borderRadius: 2,
    backgroundColor: Colors.full_white,
    marginRight: 14,
    shadowColor: Colors.full_white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  sectionTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: Colors.full_white,
    letterSpacing: 0.5,
    fontFamily: Fonts.PoppinsSemiBold,
    textShadowColor: Colors.dark_black + '40',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  sectionTitleIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.full_white + '20',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.dark_black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  brandList: {
    paddingBottom: 150,
  },
});

export default SakshamInvoiceBrands;
