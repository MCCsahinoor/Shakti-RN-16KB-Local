import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {CCDistOrderEntryRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/CCDistOrderEntryRepository';
import {ProductSkuGetUseCase} from '../../../../domain/useCases/SakshamCCDistributor/ProductSkuGetUseCase';
import {IProductSkuGetParams} from '../../../../domain/repositories/ICCDistOrderEntryRepository';
import {CCDistProductCatgItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import {CCDistMappingListItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import {CCDistOrderEntryDetailItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailItem.entities';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {useFocusEffect} from '@react-navigation/native';
import {CCDistProductItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistProductResponse.entities';
import {CCDistProductBrandItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistProductBrandResponse.entities';
import {CCDistProductSkuItem} from '../../../../domain/entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';
import {Colors, Fonts} from '../../../theme/theme';
import CCDistOrderCartModal from './CCDistOrderCartModal';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {formatIndianCurrency} from '../../../utils/formatIndianCurrency';
import CCDistOrderSkuListShimmer from '../Components/CCDistOrderEntry/CCDistOrderSkuListShimmer';
import NoDataFound from '../../../components/NoDataFound';
import CCDistOrderFooter from '../Components/CCDistOrderEntry/CCDistOrderFooter';
import CCDistOrderSkuItem from '../Components/CCDistOrderEntry/CCDistOrderSkuItem';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';

interface CCDistOrderSkuListProps {
  navigation: any;
  route: {
    params: {
      product_data: CCDistProductItem[];
      brand: CCDistProductBrandItem;
      catg_data: CCDistProductCatgItem;
      retailer: CCDistMappingListItem;
      cartArray: CCDistOrderEntryDetailItem[];
      ccUnserviced: boolean;
      oh_id: number;
    };
  };
}

interface CartItem extends CCDistProductSkuItem {
  nop: number;
  totalItemVal: number;
}

const CCDistOrderSkuList = ({navigation, route}: CCDistOrderSkuListProps) => {
  const {
    product_data,
    catg_data,
    brand,
    retailer,
    cartArray,
    ccUnserviced,
    oh_id,
  } = route.params || {};
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    [],
    [],
    {itemsPerPage: 21, initialPage: 1, onlyLoadMore: true},
  );
  const ccdistOrderEntryRepository = new CCDistOrderEntryRepository();
  const productSkuGetUseCase = new ProductSkuGetUseCase(
    ccdistOrderEntryRepository,
  );
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const [skuList, setSkuList] = useState<CartItem[]>([]);
  const [cartArrayState, setCartArrayState] = useState<CartItem[]>([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [cartModalVisible, setCartModalVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (product_data) {
        const processedShadeData: any[] = [];
        product_data.forEach((item: any) => {
          processedShadeData.push({
            prd_code: item.PrdCode,
            shd_code: item.ShdCode ? item.ShdCode : '',
          });
        });
        GetProductSkuList(processedShadeData);
      }
    }, []),
  );

  const GetProductSkuList = async (processedShadeData: any[]) => {
    try {
      setIsApiCall(true);
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) {
        setIsLoading(false);
        return;
      }

      const params: IProductSkuGetParams = {
        sd_id: retailer.sd_id,
        dist_code: userDetails.default_dlr_code,
        jsonstr: JSON.stringify(processedShadeData),
      };
      const response = await productSkuGetUseCase.execute(params);
      console.log('API Response:', response);
      console.log('SkuList from response:', response.SkuList);

      const skuListWithCart = (response.SkuList || []).map(
        (sku: CCDistProductSkuItem) => {
          console.log('Processing SKU:', sku);
          // Create a new CartItem that extends the entity
          const cartItem = Object.assign(sku, {
            nop: 0,
            totalItemVal: 0,
          }) as CartItem;
          return cartItem;
        },
      );
      console.log('Final SKU List:', skuListWithCart);
      setSkuList(skuListWithCart);
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const actualTotal = (
    sku_dnp: number,
    sku_nop: number,
    sku_gst_rate: number,
    sku_discount_amt: number,
  ) => {
    return (
      Number(sku_nop) *
      (Number(sku_dnp) -
        Number(sku_discount_amt) +
        (Number(sku_dnp) - Number(sku_discount_amt)) *
          (Number(sku_gst_rate) / 100))
    );
  };

  const addItem = (item: CartItem) => {
    const updatedSkuList = skuList.map(sku => {
      if (sku.SkuCode === item.SkuCode) {
        const newNop = item.nop + Number(item.OrderNopStep);
        const newTotalItemVal = (Number(item.SkuDnp) * Number(newNop)).toFixed(
          2,
        );
        return Object.assign(sku, {
          nop: newNop,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const removeItem = (item: CartItem) => {
    if (item.nop === 0) {
      return false;
    }

    const updatedSkuList = skuList.map(sku => {
      if (sku.SkuCode === item.SkuCode) {
        const newNop = Math.max(0, item.nop - Number(item.OrderNopStep));
        const newTotalItemVal = (Number(item.SkuDnp) * Number(newNop)).toFixed(
          2,
        );
        return Object.assign(sku, {
          nop: newNop,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const skuChange = (item: CartItem, newNop: string) => {
    const nopValue = Number(newNop) || 0;

    if (nopValue > 0) {
      if (nopValue % item.OrderNopStep !== 0) {
        dispatch(
          showAlertWithCallbacks({
            isVisible: true,
            headerText: item.SkuDesc,
            subHeaderText: `Please enter multiply of- ${item.OrderNopStep}`,
            confirmActionButtonText: 'Yes, proceed!',
            skipButtonText: 'Cancel',
            allowSkip: true,
            iconName: 'alert',
            onConfirm: () => {
              const updatedSkuList = skuList.map(sku => {
                if (sku.SkuCode === item.SkuCode) {
                  const newTotalItemVal = (
                    Number(item.SkuDnp) * Number(item.OrderNopStep)
                  ).toFixed(2);
                  return Object.assign(sku, {
                    nop: Number(item.OrderNopStep),
                    totalItemVal: parseFloat(newTotalItemVal),
                  }) as CartItem;
                }
                return sku;
              });
              setSkuList(updatedSkuList);
              updateCartArray(updatedSkuList);
              dispatch(hideAlert());
            },
            onSkip: () => {
              dispatch(hideAlert());
            },
          }) as any,
        );
        return;
      }
    }

    const updatedSkuList = skuList.map(sku => {
      if (sku.SkuCode === item.SkuCode) {
        const newTotalItemVal = (
          Number(item.SkuDnp) * Number(nopValue)
        ).toFixed(2);
        return Object.assign(sku, {
          nop: nopValue,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as CartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const updateCartArray = (updatedSkuList: CartItem[]) => {
    const cartItems = updatedSkuList.filter(item => item.nop > 0);
    setCartArrayState(cartItems);

    let totalValue = 0;
    cartItems.forEach(item => {
      totalValue += actualTotal(
        item.SkuDnp,
        item.nop,
        item.SkuGstRate,
        item.SkuDiscountAmt,
      );
    });
    setTotalOrderValue(totalValue);
  };

  const openOrderCartModal = () => {
    if (cartArrayState.length > 0) {
      setCartModalVisible(true);
    } else {
      CommonToastModel('error', 'Please add order to checkout.');
    }
  };

  const closeCartModal = () => {
    setCartModalVisible(false);
  };

  const renderSkuItem = (item: CartItem, index: number) => (
    <CCDistOrderSkuItem
      key={index}
      item={item}
      index={index}
      onAddItem={addItem}
      onRemoveItem={removeItem}
      onSkuChange={skuChange}
    />
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Order Entry'}
        borderRadius={10}
        showCartIcon={cartArrayState.length > 0 ? true : false}
        cartCount={cartArrayState.length}
        onCartPress={openOrderCartModal}
      />
      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <CCDistOrderSkuListShimmer skuCount={7} />
        ) : skuList.length > 0 ? (
          skuList.map((item, index) => renderSkuItem(item, index))
        ) : (
          <NoDataFound content="No SKU found" isApiCall={isApiCall} />
        )}
      </ScrollView>

      <CCDistOrderFooter
        cartArrayState={cartArrayState}
        totalOrderValue={totalOrderValue}
        openOrderCartModal={openOrderCartModal}
      />

      <CCDistOrderCartModal
        visible={cartModalVisible}
        onClose={closeCartModal}
        cartArray={cartArrayState}
        totalOrderValue={totalOrderValue}
        retailer={retailer}
        navigation={navigation}
        ccUnserviced={ccUnserviced}
        oh_id={oh_id}
        onCartUpdate={updatedCart => {
          setCartArrayState(updatedCart);
          let totalValue = 0;
          updatedCart.forEach(item => {
            totalValue += actualTotal(
              item.SkuDnp,
              item.nop,
              item.SkuGstRate,
              item.SkuDiscountAmt,
            );
          });
          setTotalOrderValue(totalValue);
        }}
        onOrderSuccess={() => {
          // Navigate to order list after successful order submission
          navigation.navigate('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.CCDistOrderList,
          });
        }}
      />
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
});

export default CCDistOrderSkuList;
