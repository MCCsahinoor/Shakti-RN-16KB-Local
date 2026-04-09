import {View, StyleSheet} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {useFocusEffect} from '@react-navigation/native';
import {SakshamCreateInvoiceRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import {InvoiceSearchSKUUseCase} from '../../../../domain/useCases/SakshamCCDistributor/InvoiceSearchSKUUseCase';
import {IInvoiceSearchSKUParams} from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import {StockProductListItem} from '../../../../domain/entities/SakshamCCDistributor/StockProductListResponse.entities';
import {BillingInfoRetailerItem} from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import {DistributorListItem} from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import {StockBrandListItem} from '../../../../domain/entities/SakshamCCDistributor/StockBrandListResponse.entities';
import {StockCatListItem} from '../../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import {InvoiceSearchSKUItem} from '../../../../domain/entities/SakshamCCDistributor/InvoiceSearchSKUResponse.entities';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import SakshamInvoiceCartModal from './SakshamInvoiceCartModal';
import CustomFlatList from '../../../components/CustomFlatList';
import SkuItemCard from '../Components/SakshamCreateInvoice/SkuItemCard';
import SkuItemShimmer from '../Components/SakshamCreateInvoice/SkuItemShimmer';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import SakshamInvoiceFooter from '../Components/SakshamCreateInvoice/SakshamInvoiceFooter';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import {InvoiceCartItem} from './SakshamInvoiceEntry';
import {
  showAlertWithCallbacks,
  hideAlert,
} from '../../../store/reducers/alertSlice';
import {AppDispatch} from '../../../store';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

interface SakshamUnservicedInvoiceEntryProps {
  navigation: any;
  route: {
    params: {
      category: StockCatListItem;
      brand: StockBrandListItem;
      retailer: BillingInfoRetailerItem;
      distributor: DistributorListItem;
      cartArray: any[];
      product_data: StockProductListItem[];
      shade_data: any[];
      unservicedInvoice: boolean;
    };
  };
}

export interface UnservicedInvoiceCartItem extends InvoiceSearchSKUItem {
  nop: number;
  totalItemVal: number;
}

const SakshamUnservicedInvoiceEntry = ({
  navigation,
  route,
}: SakshamUnservicedInvoiceEntryProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    category,
    brand,
    retailer,
    distributor,
    product_data,
    shade_data,
    unservicedInvoice,
  } = route.params || {};

  const [isLoading, setIsLoading] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [skuList, setSkuList] = useState<UnservicedInvoiceCartItem[]>([]);
  const [cartArrayState, setCartArrayState] = useState<
    UnservicedInvoiceCartItem[]
  >([]);
  const [totalOrderValue, setTotalOrderValue] = useState(0);
  const [cartModalVisible, setCartModalVisible] = useState(false);

  const createInvoiceRepository = new SakshamCreateInvoiceRepository();
  const invoiceSearchSKUUseCase = new InvoiceSearchSKUUseCase(
    createInvoiceRepository,
  );
  const {loadMoreData, hasMore, loadMore} =
    useSearchAndLoadMore<UnservicedInvoiceCartItem>(skuList, [], {
      onlyLoadMore: true,
      itemsPerPage: 10,
    });

  useFocusEffect(
    useCallback(() => {
      if (shade_data) {
        const processedShadeData: any[] = [];
        shade_data.forEach((item: any) => {
          processedShadeData.push({
            prd_code: item.PrdCode || item.prd_code,
            shd_code: item.shd_code || item.ShdCode || '',
          });
        });
        getInvoiceSearchSKU(processedShadeData);
      }
    }, []),
  );

  const getInvoiceSearchSKU = async (processedShadeData: any[]) => {
    try {
      setIsApiCall(true);
      setIsLoading(true);

      const params: IInvoiceSearchSKUParams = {
        dist_code: distributor?.DistributorCode || '',
        rtlr_code: retailer?.DealerCode || '',
        jsonstr: JSON.stringify(processedShadeData),
      };

      console.log('Params ===> ', params);
      const response = await invoiceSearchSKUUseCase.execute(params);
      console.log('SKUList ===> ', response);

      if (response?.SkuList?.length > 0) {
        const skuListWithCart = response.SkuList.map(
          (sku: InvoiceSearchSKUItem) => {
            const cartItem = Object.assign(sku, {
              nop: 0,
              totalItemVal: 0,
            }) as UnservicedInvoiceCartItem;
            return cartItem;
          },
        );
        setSkuList(skuListWithCart);
        console.log('Mapped SKU List:', skuListWithCart);
      } else {
        setSkuList([]);
      }
    } catch (error) {
      console.log('Error ===> ', error);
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

  const addItem = (item: UnservicedInvoiceCartItem) => {
    const updatedSkuList = skuList.map(sku => {
      if (sku.SkuCode === item.SkuCode) {
        const newNop = item.nop + Number(item.OrderNopStep);
        const newTotalItemVal = (Number(item.SkuDnp) * Number(newNop)).toFixed(
          2,
        );
        return Object.assign(sku, {
          nop: newNop,
          totalItemVal: parseFloat(newTotalItemVal),
        }) as UnservicedInvoiceCartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const removeItem = (item: UnservicedInvoiceCartItem) => {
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
        }) as UnservicedInvoiceCartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const skuChange = (item: UnservicedInvoiceCartItem, newNop: string) => {
    const nopValue = Number(newNop) || 0;

    if (nopValue < 0) {
      const updatedSkuList = skuList.map(sku => {
        if (sku.SkuCode === item.SkuCode) {
          return Object.assign(sku, {
            nop: 0,
            totalItemVal: 0,
          }) as UnservicedInvoiceCartItem;
        }
        return sku;
      });
      setSkuList(updatedSkuList);
      updateCartArray(updatedSkuList);
      return;
    }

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
                  }) as UnservicedInvoiceCartItem;
                }
                return sku;
              });
              setSkuList(updatedSkuList);
              updateCartArray(updatedSkuList);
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
        }) as UnservicedInvoiceCartItem;
      }
      return sku;
    });

    setSkuList(updatedSkuList);
    updateCartArray(updatedSkuList);
  };

  const updateCartArray = (updatedSkuList: UnservicedInvoiceCartItem[]) => {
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

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Unserviced Invoice Entry'}
        borderRadius={10}
        showCartIcon={cartArrayState.length > 0 ? true : false}
        cartCount={cartArrayState.length}
        onCartPress={openOrderCartModal}
      />
      {isLoading ? (
        <View style={styles.contentContainer}>
          <CustomShimmerEffect
            count={10}
            height={80}
            width="100%"
            borderRadius={10}
            customComponent={<SkuItemShimmer />}
          />
        </View>
      ) : (
        <CustomFlatList
          data={loadMoreData}
          renderItem={({item, index}) => (
            <SkuItemCard
              item={item}
              index={index}
              addItem={addItem}
              removeItem={removeItem}
              skuChange={skuChange}
            />
          )}
          keyExtractor={(item, index) => item.SkuCode + '_' + index}
          isApiCall={isApiCall}
          hasMore={hasMore}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          showShimmer={true}
          shimmerComponent={<SkuItemShimmer />}
        />
      )}

      <SakshamInvoiceFooter
        cartArrayState={cartArrayState}
        totalOrderValue={totalOrderValue}
        openOrderCartModal={openOrderCartModal}
      />

      <SakshamInvoiceCartModal
        visible={cartModalVisible}
        onClose={closeCartModal}
        cartArray={cartArrayState}
        totalOrderValue={totalOrderValue}
        retailer={retailer}
        distributor={distributor}
        navigation={navigation}
        unservicedInvoice={unservicedInvoice}
        onCartUpdate={(
          updatedCart: InvoiceCartItem[] | UnservicedInvoiceCartItem[],
        ) => {
          setCartArrayState(updatedCart as UnservicedInvoiceCartItem[]);
          let totalValue = 0;
          updatedCart.forEach(
            (item: InvoiceCartItem | UnservicedInvoiceCartItem) => {
              totalValue += actualTotal(
                item.SkuDnp,
                item.nop,
                item.SkuGstRate,
                item.SkuDiscountAmt,
              );
            },
          );
          setTotalOrderValue(totalValue);
        }}
        onOrderSuccess={() => {
          // Navigate to invoices list after successful order submission
          navigation.navigate('DrawerStack', {
            screen: COMMON_APP_ROUTE_NAME.SakshamInvoices,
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
    padding: 10,
  },
});

export default SakshamUnservicedInvoiceEntry;
