import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import { StockBrandListItem } from '../../../../domain/entities/SakshamCCDistributor/StockBrandListResponse.entities';
import { DistributorListItem } from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import { StockCatListItem } from '../../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import { GetStockProductListUseCase } from '../../../../domain/useCases/SakshamCCDistributor/GetStockProductListUseCase';
import { SakshamCreateInvoiceRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import { IGetStockProductListParams } from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import { useFocusEffect } from '@react-navigation/native';
import { StockProductListItem } from '../../../../domain/entities/SakshamCCDistributor/StockProductListResponse.entities';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import LinearGradient from 'react-native-linear-gradient';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ProductShimmerItem from '../Components/CCDistOrderEntry/ProductShimmerItem';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { BillingInfoRetailerItem } from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';

interface SakshamInvoiceProductsProps {
  navigation: any;
  route: {
    params: {
      category: StockCatListItem;
      brand: StockBrandListItem;
      retailer: BillingInfoRetailerItem;
      distributor: DistributorListItem;
      cartArray: any[];
      unservicedInvoice: boolean;
    };
  };
}

interface ProductItem {
  product: StockProductListItem;
  added: boolean;
}

const SakshamInvoiceProducts = ({
  navigation,
  route,
}: SakshamInvoiceProductsProps) => {
  const { category, brand, retailer, distributor, cartArray, unservicedInvoice } =
    route.params || {};
  const [productList, setProductList] = useState<ProductItem[]>([]);
  const [groupByProductList, setGroupByProductList] = useState<
    Record<string, ProductItem[]>
  >({});
  const [displayProductList, setDisplayProductList] = useState<ProductItem[]>(
    [],
  );
  const [tabSelection, setTabSelection] = useState<string>('');
  const [counts, setCounts] = useState({ total: 0, base: 0, ready: 0, other: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isApiCall, setIsApiCall] = useState(false);
  const [switchOptions, setSwitchOptions] = useState<
    { title: string; value: string }[]
  >([]);
  const { loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
    displayProductList,
    [],
    { itemsPerPage: 10, initialPage: 1, onlyLoadMore: true },
  );
  const sakshamCreateInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getStockProductListUseCase = new GetStockProductListUseCase(
    sakshamCreateInvoiceRepository,
  );

  useFocusEffect(
    useCallback(() => {
      if (brand) {
        setCounts({ total: 0, base: 0, ready: 0, other: 0 });
        GetProductList();
      }
      return () => resetLoadMore();
    }, [brand]),
  );

  const GetProductList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const params: IGetStockProductListParams = {
        jsonstr: JSON.stringify([{ paramcol: brand.OebId }]),
      };
      const response = await getStockProductListUseCase.execute(params);

      console.log('ProductList: ', response);
      if (response?.StockProductList) {
        const processedProducts = response.StockProductList.map(
          (item: StockProductListItem) => {
            let productType = item.OelProductTypeDesc;
            if (productType === 'READY SHADE') productType = 'READY_SHADE';

            const modifiedProduct = {
              PrdCode: item.PrdCode,
              PrdDesc: item.PrdDesc,
              OelProductTypeDesc: productType,
              ShdCode: item.ShdCode,
              ShdDesc: item.ShdDesc,
            } as StockProductListItem;

            return { product: modifiedProduct, added: false };
          },
        );
        setProductList(processedProducts);
        processProductGroups(processedProducts);
      } else {
        setProductList([]);
        setGroupByProductList({});
        setSwitchOptions([]);
      }
    } catch (error) {
      console.log('error: ', error);
      setSwitchOptions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const processProductGroups = (products: ProductItem[]) => {
    const grouped = products.reduce((prev, now) => {
      let productType = now.product.OelProductTypeDesc;
      if (productType === 'READY SHADE') productType = 'READY_SHADE';
      if (!prev[productType]) prev[productType] = [];
      prev[productType].push(now);
      return prev;
    }, {} as Record<string, ProductItem[]>);

    setGroupByProductList(grouped);

    const newCounts = {
      base: grouped.BASE ? 1 : 0,
      ready: grouped.READY_SHADE ? 1 : 0,
      other: grouped.OTHER ? 1 : 0,
      total: 0,
    };
    newCounts.total = newCounts.base + newCounts.ready + newCounts.other;
    setCounts(newCounts);

    // Calculate switch options immediately here instead of in useEffect
    const options = [];
    if (newCounts.base > 0) options.push({ title: 'BASES', value: 'B' });
    if (newCounts.ready > 0) options.push({ title: 'READY SHADES', value: 'R' });
    if (newCounts.other > 0) options.push({ title: 'OTHERS', value: 'O' });
    setSwitchOptions(options);

    if (newCounts.total === 1) {
      if (newCounts.base === 1) {
        setTabSelection('B');
        setDisplayProductList(grouped.BASE || []);
      } else if (newCounts.ready === 1) {
        setTabSelection('R');
        setDisplayProductList(grouped.READY_SHADE || []);
      } else if (newCounts.other === 1) {
        setTabSelection('O');
        setDisplayProductList(grouped.OTHER || []);
      }
    } else if (newCounts.total > 1) {
      if (newCounts.base > 0) {
        setTabSelection('B');
        setDisplayProductList(grouped.BASE || []);
      } else if (newCounts.ready > 0) {
        setTabSelection('R');
        setDisplayProductList(grouped.READY_SHADE || []);
      } else if (newCounts.other > 0) {
        setTabSelection('O');
        setDisplayProductList(grouped.OTHER || []);
      }
    }
  };

  const switchTab = (flag: string) => {
    setTabSelection(flag);
    const tabTypeMap = {
      B: 'BASE',
      R: 'READY_SHADE',
      O: 'OTHER',
    };
    const groupedProducts = productList.reduce((prev, now) => {
      if (!prev[now.product.OelProductTypeDesc]) {
        prev[now.product.OelProductTypeDesc] = [];
      }
      prev[now.product.OelProductTypeDesc].push(now);
      return prev;
    }, {} as Record<string, ProductItem[]>);

    const selectedType = tabTypeMap[flag as keyof typeof tabTypeMap];
    setDisplayProductList(groupedProducts[selectedType] || []);
  };

  const selectProduct = (productData: ProductItem) => {
    if (productData.added === false) {
      productData.added = true;
    } else {
      productData.added = false;
    }
    setProductList(prev => [...prev]);
    setDisplayProductList(prev => [...prev]);
  };

  const goToShadeList = () => {
    const addedProducts = productList.filter(item => item.added);
    const addedProducts_BASE = addedProducts.filter(
      item => item.product.OelProductTypeDesc === 'BASE',
    );
    const addedProducts_READY = addedProducts.filter(
      item => item.product.OelProductTypeDesc === 'READY_SHADE',
    );
    const addedProducts_OTHER = addedProducts.filter(
      item => item.product.OelProductTypeDesc === 'OTHER',
    );

    if (addedProducts.length === 0) {
      CommonToastModel(
        'error',
        'At least one Product selection is mandatory.',
        3000,
      );
      return;
    }

    const typeCount =
      (addedProducts_BASE.length > 0 ? 1 : 0) +
      (addedProducts_READY.length > 0 ? 1 : 0) +
      (addedProducts_OTHER.length > 0 ? 1 : 0);

    if (typeCount > 1) {
      CommonToastModel(
        'error',
        'Please select only one type of product.',
        3000,
      );
      return;
    }

    const navigationParams = {
      category,
      brand,
      retailer,
      distributor,
      cartArray,
      unservicedInvoice,
    };

    if (addedProducts_READY.length > 0 || addedProducts_OTHER.length > 0) {
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.SakshamInvoiceShades,
        params: {
          ...navigationParams,
          product_data: addedProducts.map(item => item.product),
        },
      });
    } else if (addedProducts_BASE.length > 0) {
      const productsWithShade = addedProducts.map(item => ({
        ...item.product,
        shd_code: '0991',
        shd_desc: '',
      }));
      navigation.navigate('MainStack', {
        screen: unservicedInvoice
          ? COMMON_APP_ROUTE_NAME.SakshamUnservicedInvoiceEntry
          : COMMON_APP_ROUTE_NAME.SakshamInvoiceEntry,
        params: { ...navigationParams, shade_data: productsWithShade },
      });
    }
  };

  const renderProductItem = ({ item }: { item: ProductItem }) => (
    <TouchableOpacity
      style={styles.productItemTouchable}
      activeOpacity={0.92}
      onPress={() => selectProduct(item)}>
      <LinearGradient
        colors={[Colors.primary_tints_bg_8, Colors.full_white]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.productItemCard}>
        <View style={{
          paddingVertical: 10,
          paddingHorizontal: 10,
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <View style={styles.productAccent} />
          <View style={styles.productInfoContainer}>
            <Text style={styles.productTitle} numberOfLines={2}>
              {item.product.PrdDesc}
            </Text>
            <Text style={styles.productSubtitle} numberOfLines={1}>
              <Text style={styles.productLabel}>Code: </Text>
              <Text style={styles.productValue}>{item.product.PrdCode}</Text>
            </Text>
          </View>
          <View style={styles.productCheckboxContainer}>
            <BouncyCheckbox
              size={26}
              fillColor={Colors.primary_shades_bg_5}
              unFillColor={Colors.primary_tints_bg_10}
              isChecked={item.added}
              useBuiltInState={false}
              onPress={() => selectProduct(item)}
              iconStyle={{
                borderColor: Colors.primary_shades_bg_5,
                borderRadius: 15,
              }}
              innerIconStyle={{ borderRadius: 15, borderWidth: 1.5 }}
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Products'}
        borderRadius={10}
      />
      {isLoading ? (
        <View style={{ padding: 10 }}>
          <CustomShimmerEffect
            count={9}
            height={70}
            width="100%"
            borderRadius={10}
            customComponent={<ProductShimmerItem />}
          />
        </View>
      ) : (
        <>
          <View style={styles.contentContainer}>
            {switchOptions.length > 0 && (
              <View style={{ marginBottom: 15 }}>
                <CustomSwitchBox
                  options={switchOptions}
                  selectedValue={tabSelection}
                  onPress={switchTab}
                  boxheight={38}
                  fontSize={13}
                />
              </View>
            )}

            <CustomFlatList
              data={loadMoreData}
              renderItem={renderProductItem}
              keyExtractor={item => item.product.PrdCode}
              onEndReached={loadMore}
              hasMore={hasMore}
              isApiCall={isApiCall}
              contentContainerStyle={{ paddingBottom: 80 }}
              showShimmer={true}
              shimmerComponent={<ProductShimmerItem />}
              shimmerCount={1}
            />
          </View>
          {counts.total > 0 &&
            productList.length > 0 &&
            productList.filter(item => item.added).length > 0 && (
              <CustomFabButton onPress={goToShadeList} name={'arrow-right'} />
            )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  productItemTouchable: {
    marginBottom: 12,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  productItemCard: {
    borderRadius: 14,
  },
  productAccent: {
    width: 5,
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.primary_shades_bg_5,
    marginRight: 14,
  },
  productInfoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  productTitle: {
    fontSize: 14,
    color: Colors.primary_shades_bg_7,
    fontFamily: Fonts.PoppinsSemiBold,
    marginBottom: 2,
  },
  productSubtitle: {
    fontSize: 10,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsRegular,
  },
  productCheckboxContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productLabel: {
    color: Colors.color_dark_gray,
    fontFamily: Fonts.PoppinsRegular,
    fontSize: 10,
  },
  productValue: {
    color: Colors.primary_shades_bg_7,
    fontFamily: Fonts.PoppinsMedium,
    fontSize: 10,
  },
});

export default SakshamInvoiceProducts;
