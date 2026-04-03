import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useCallback, useState, useEffect } from 'react';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { CCDistMappingListItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import { CCDistOrderEntryDetailItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailItem.entities';
import { CCDistProductBrandItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductBrandResponse.entities';
import { CCDistProductCatgItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import { useFocusEffect } from '@react-navigation/native';
import { CCDistOrderEntryRepository } from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import { ProductGetUseCase } from '../../../../domain/useCases/SakshamCCDistributor/ProductGetUseCase';
import { IProductGetParams } from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import { CCDistProductItem } from '../../../../domain/entities/SakshamCCDistributor/CCDistProductResponse.entities';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { Colors, Fonts } from '../../../theme/theme';
import LinearGradient from 'react-native-linear-gradient';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import CustomSwitchBox from '../../../components/AllInputs/CustomSwitchBox';
import CustomFlatList from '../../../components/CustomFlatList';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import ProductShimmerItem from '../Components/CCDistOrderEntry/ProductShimmerItem';

interface CCDistOrderPoductListProps {
  navigation: any;
  route: {
    params: {
      catg_data: CCDistProductCatgItem;
      brand: CCDistProductBrandItem;
      retailer: CCDistMappingListItem;
      cartArray: CCDistOrderEntryDetailItem[];
      ccUnserviced: boolean;
      oh_id: number;
    };
  };
}

interface ProductItem {
  product: CCDistProductItem;
  added: boolean;
}

const PRODUCT_TYPES = {
  BASE: 'BASE',
  READY_SHADE: 'READY_SHADE',
  OTHER: 'OTHER',
} as const;

const TAB_MAPPING = {
  B: PRODUCT_TYPES.BASE,
  R: PRODUCT_TYPES.READY_SHADE,
  O: PRODUCT_TYPES.OTHER,
} as const;

const CCDistOrderProductList = ({
  navigation,
  route,
}: CCDistOrderPoductListProps) => {
  const { catg_data, brand, retailer, cartArray, ccUnserviced, oh_id } =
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
    { itemsPerPage: 21, initialPage: 1, onlyLoadMore: true },
  );
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const productGetUseCase = new ProductGetUseCase(ccdistOrderEntryRepository);

  useFocusEffect(
    useCallback(() => {
      if (brand) {
        setCounts({ total: 0, base: 0, ready: 0, other: 0 });
        GetProductList();
      }
      return () => resetLoadMore();
    }, [brand]),
  );

  useEffect(() => {
    const options = [];
    if (counts.base > 0) options.push({ title: 'BASES', value: 'B' });
    if (counts.ready > 0) options.push({ title: 'READY SHADES', value: 'R' });
    if (counts.other > 0) options.push({ title: 'OTHERS', value: 'O' });
    setSwitchOptions(options);
  }, [counts]);

  const GetProductList = async () => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const params: IProductGetParams = {
        jsonstr: JSON.stringify([{ paramcol: brand.OebId }]),
      };
      const response = await productGetUseCase.execute(params);

      if (response?.ProductList) {
        const processedProducts = response.ProductList.map(
          (item: CCDistProductItem) => ({
            product: item,
            added: false,
          }),
        );
        setProductList(processedProducts);
        processProductGroups(processedProducts);
      } else {
        setProductList([]);
        setGroupByProductList({});
      }
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const processProductGroups = (products: ProductItem[]) => {
    const grouped = products.reduce((prev, now) => {
      let productType =
        now.product.OelProductTypeDesc === 'READY SHADE'
          ? 'READY_SHADE'
          : now.product.OelProductTypeDesc;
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

    // Set initial display and tab selection
    const priorityOrder = ['O', 'R', 'B'];
    const selectedTab =
      priorityOrder.find(
        tab =>
          newCounts[
          TAB_MAPPING[tab as keyof typeof TAB_MAPPING] === 'READY_SHADE'
            ? 'ready'
            : (TAB_MAPPING[
              tab as keyof typeof TAB_MAPPING
            ].toLowerCase() as keyof typeof newCounts)
          ] === 1,
      ) || '';

    setTabSelection(selectedTab);
    setDisplayProductList(
      grouped[TAB_MAPPING[selectedTab as keyof typeof TAB_MAPPING]] || [],
    );
  };

  const switchTab = (flag: string) => {
    setTabSelection(flag);
    setDisplayProductList(
      groupByProductList[TAB_MAPPING[flag as keyof typeof TAB_MAPPING]] || [],
    );
  };

  const selectProduct = (productData: ProductItem) => {
    const updateProduct = (item: ProductItem) =>
      item.product.PrdCode === productData.product.PrdCode
        ? { ...item, added: !item.added }
        : item;

    setProductList(prev => prev.map(updateProduct));
    setDisplayProductList(prev => prev.map(updateProduct));
  };

  const goToShadeList = () => {
    const addedProducts = productList.filter(item => item.added);

    if (addedProducts.length === 0) {
      CommonToastModel(
        'error',
        'At least one Product selection is mandatory.',
        3000,
      );
      return;
    }

    const productTypes = {
      base: addedProducts.filter(
        item => item.product.OelProductTypeDesc === 'BASE',
      ),
      ready: addedProducts.filter(
        item => item.product.OelProductTypeDesc === 'READY_SHADE',
      ),
      other: addedProducts.filter(
        item => item.product.OelProductTypeDesc === 'OTHER',
      ),
    };

    // Check if multiple types are selected
    const selectedTypes = Object.values(productTypes).filter(
      type => type.length > 0,
    );
    if (selectedTypes.length > 1) {
      CommonToastModel(
        'error',
        'Please select only one type of product.',
        3000,
      );
      return;
    }

    const navigationParams = {
      catg_data,
      brand,
      retailer,
      cartArray,
      ccUnserviced,
      oh_id,
    };

    if (counts.total === 1) {
      navigation.navigate(COMMON_APP_ROUTE_NAME.CCDistOrderSkuList, {
        ...navigationParams,
        product_data: addedProducts.map(item => item.product),
      });
    } else if (counts.total > 1) {
      if (productTypes.base.length > 0) {
        const productsWithShade = addedProducts.map(item => ({
          ...item.product,
          shd_code: '0991',
          shd_desc: '',
        }));
        navigation.navigate(COMMON_APP_ROUTE_NAME.CCDistOrderSkuList, {
          ...navigationParams,
          shade_data: productsWithShade,
        });
      } else {
        navigation.navigate(COMMON_APP_ROUTE_NAME.CCDistOrderSkuList, {
          ...navigationParams,
          product_data: addedProducts.map(item => item.product),
        });
      }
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
          padding: 10,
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
        headerTitle={'Product'}
        borderRadius={10}
      />
      {isLoading ? (
        <View style={{ padding: 10 }}>
          <CustomShimmerEffect
            count={10}
            height={70}
            width="100%"
            borderRadius={10}
            customComponent={<ProductShimmerItem />}
          />
        </View>
      ) : (
        <>
          <View style={styles.contentContainer}>
            {switchOptions.length > 1 && (
              <View style={{ marginBottom: 15 }}>
                <CustomSwitchBox
                  options={switchOptions}
                  selectedValue={tabSelection}
                  onPress={switchTab}
                  boxheight={38}
                  fontSize={13}
                  elevation={2}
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
    backgroundColor: Colors.pageBackground,
  },
  contentContainer: {
    flex: 1,
    padding: 10,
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

export default CCDistOrderProductList;
