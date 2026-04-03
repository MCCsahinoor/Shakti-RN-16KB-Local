import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import {useCallback, useState} from 'react';
import {SakshamCreateInvoiceRepository} from '../../../../infrastructure/repositories/SakshamCCDistributor/SakshamCreateInvoiceRepository';
import {GetStockShdListMultipleProductsUseCase} from '../../../../domain/useCases/SakshamCCDistributor/GetStockShdListMultipleProductsUseCase';
import {IShadeListParams} from '../../../../domain/repositories/ISakshamCreateInvoiceRepository';
import {StockBrandListItem} from '../../../../domain/entities/SakshamCCDistributor/StockBrandListResponse.entities';
import {DistributorListItem} from '../../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import {StockCatListItem} from '../../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import {useFocusEffect} from '@react-navigation/native';
import {StockProductListItem} from '../../../../domain/entities/SakshamCCDistributor/StockProductListResponse.entities';
import React from 'react';
import {StockShadeListItem} from '../../../../domain/entities/SakshamCCDistributor/StockShadeListResponse.entities';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import LinearGradient from 'react-native-linear-gradient';
import {Colors, Fonts} from '../../../theme/theme';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFabButton from '../../../components/AllInputs/CustomFabButton';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {BillingInfoRetailerItem} from '../../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';

interface SakshamInvoiceShadesProps {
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

interface ShadeWithAdded {
  prd_code: string;
  prd_desc: string;
  oel_product_type_desc: string | null;
  shd_code: string;
  shd_desc: string;
  StockProductList: any | null;
  added: boolean;
}

interface ShadeGroupByList {
  [key: string]: ShadeWithAdded[];
}

const SakshamInvoiceShades = ({
  navigation,
  route,
}: SakshamInvoiceShadesProps) => {
  const {
    category,
    brand,
    retailer,
    distributor,
    product_data,
    shade_data,
    cartArray,
    unservicedInvoice,
  } = route.params || {};
  const [shadeList, setShadeList] = useState<ShadeWithAdded[]>([]);
  const [shadeGroupByList, setShadeGroupByList] = useState<ShadeGroupByList>(
    {},
  );
  const [isLoading, setIsLoading] = useState(true);
  const [addedShadeList, setAddedShadeList] = useState<ShadeWithAdded[]>([]);
  const createInvoiceRepository = new SakshamCreateInvoiceRepository();
  const getStockShdListMultipleProductsUseCase =
    new GetStockShdListMultipleProductsUseCase(createInvoiceRepository);

  const GetStockShdListMultipleProducts = async () => {
    try {
      setIsLoading(true);
      const filterData: any[] = [];
      product_data.filter(item => {
        filterData.push({
          paramcol: item.PrdCode,
        });
      });
      const params: IShadeListParams = {
        keyword: '',
        jsonstr: JSON.stringify(filterData),
      };
      const response = await getStockShdListMultipleProductsUseCase.execute(
        params,
      );
      console.log('ShadeList: ', response);

      if (
        response &&
        response.StockShadeList &&
        response.StockShadeList.length > 0
      ) {
        // Add 'added' property to each shade
        const shadesWithAdded: ShadeWithAdded[] = response.StockShadeList.map(
          (shade: StockShadeListItem) => ({
            prd_code: shade.PrdCode,
            prd_desc: shade.PrdDesc,
            oel_product_type_desc: shade.OelProductTypeDesc,
            shd_code: shade.ShdCode,
            shd_desc: shade.ShdDesc,
            StockProductList: shade.StockProductList,
            added: false,
          }),
        );

        setShadeList(shadesWithAdded);

        // Group shades by product description
        const groupedShades: ShadeGroupByList = shadesWithAdded.reduce(
          (prev: ShadeGroupByList, now: ShadeWithAdded) => {
            if (!prev[now.prd_desc]) {
              prev[now.prd_desc] = [];
            }
            prev[now.prd_desc].push(now);
            return prev;
          },
          {} as ShadeGroupByList,
        );

        setShadeGroupByList(groupedShades);
      } else {
        setShadeList([]);
        setShadeGroupByList({});
      }
    } catch (error) {
      console.log('error: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const selectShade = (shadeData: ShadeWithAdded) => {
    const updatedShadeList = shadeList.map(shade =>
      shade === shadeData ? {...shade, added: !shade.added} : shade,
    );
    setShadeList(updatedShadeList);

    // Update grouped list
    const updatedGroupedShades = Object.keys(shadeGroupByList).reduce(
      (prev: ShadeGroupByList, key) => {
        prev[key] = shadeGroupByList[key].map(shade =>
          shade === shadeData ? {...shade, added: !shade.added} : shade,
        );
        return prev;
      },
      {},
    );
    setShadeGroupByList(updatedGroupedShades);
  };

  const goToSKUList = () => {
    const selectedShades = shadeList.filter(item => item.added === true);

    if (selectedShades.length > 0) {
      setAddedShadeList(selectedShades);
      navigation.navigate('MainStack', {
        screen: unservicedInvoice
          ? COMMON_APP_ROUTE_NAME.SakshamUnservicedInvoiceEntry
          : COMMON_APP_ROUTE_NAME.SakshamInvoiceEntry,
        params: {
          category: category,
          brand: brand,
          retailer: retailer,
          distributor: distributor,
          cartArray: cartArray,
          product_data: product_data,
          shade_data: selectedShades,
          unservicedInvoice: unservicedInvoice,
        },
      });
    } else {
      CommonToastModel('error', 'Please select at least one shade', 3000);
    }
  };

  useFocusEffect(
    useCallback(() => {
      GetStockShdListMultipleProducts();
    }, []),
  );

  const renderShadeItem = (shade: ShadeWithAdded) => (
    <TouchableOpacity
      key={shade.shd_code}
      style={styles.shadeItemTouchable}
      activeOpacity={0.92}
      onPress={() => selectShade(shade)}>
      <LinearGradient
        colors={[Colors.primary_tints_bg_8, Colors.full_white]}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={styles.shadeItemCard}>
        <View style={styles.shadeAccent} />
        <View style={styles.shadeInfoContainer}>
          <Text style={styles.shadeTitle} numberOfLines={2}>
            {shade.shd_desc}
          </Text>
        </View>
        <View style={styles.shadeCheckboxContainer}>
          <BouncyCheckbox
            size={26}
            fillColor={Colors.primary_shades_bg_5}
            unFillColor={Colors.primary_tints_bg_10}
            isChecked={shade.added}
            useBuiltInState={false}
            onPress={() => selectShade(shade)}
            iconStyle={{
              borderColor: Colors.primary_shades_bg_5,
              borderRadius: 15,
            }}
            innerIconStyle={{borderRadius: 15, borderWidth: 1.5}}
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderShadeGroup = (productDesc: string, shades: ShadeWithAdded[]) => (
    <View key={productDesc} style={styles.groupContainer}>
      <LinearGradient
        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
        style={styles.groupHeader}>
        <Icon
          name="cube-outline"
          size={20}
          color={Colors.full_white}
          style={styles.groupIcon}
        />
        <Text style={styles.groupTitle}>{productDesc}</Text>
      </LinearGradient>
      <View style={styles.groupContent}>{shades.map(renderShadeItem)}</View>
    </View>
  );

  return (
    <View style={styles.mainContainer}>
      <CustomInnerPageHeader
        navigation={navigation}
        headerTitle={'Shades'}
        borderRadius={10}
      />
      {isLoading ? (
        <View style={{padding: 10}}>
          <CustomShimmerEffect
            count={9}
            height={70}
            width="100%"
            borderRadius={10}
          />
        </View>
      ) : (
        <>
          <View style={styles.contentContainer}>
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}>
              {Object.entries(shadeGroupByList).map(([productDesc, shades]) =>
                renderShadeGroup(productDesc, shades),
              )}
            </ScrollView>
          </View>
          {shadeList.length > 0 &&
            shadeList.filter(item => item.added).length > 0 && (
              <CustomFabButton onPress={goToSKUList} name={'arrow-right'} />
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
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  groupContainer: {
    marginBottom: 12,
  },
  groupHeader: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupIcon: {
    marginRight: 6,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.full_white,
    fontFamily: Fonts.RobotoBold,
  },
  groupContent: {
    gap: 8,
  },
  shadeItemTouchable: {
    borderRadius: 10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '50',
  },
  shadeItemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
    minHeight: 50,
  },
  shadeAccent: {
    width: 4,
    height: '85%',
    borderRadius: 2,
    backgroundColor: Colors.primary_shades_bg_5,
    marginRight: 10,
  },
  shadeInfoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  shadeTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary_shades_bg_7,
    fontFamily: Fonts.RobotoBold,
    marginBottom: 1,
  },
  shadeSubtitle: {
    fontSize: 9,
    color: Colors.color_dark_gray,
    fontFamily: Fonts.RobotoRegular,
  },
  shadeCheckboxContainer: {
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shadeLabel: {
    color: Colors.color_dark_gray,
    fontFamily: Fonts.RobotoRegular,
    fontSize: 9,
  },
  shadeValue: {
    color: Colors.primary_shades_bg_7,
    fontFamily: Fonts.RobotoMedium,
    fontSize: 11,
  },
});

export default SakshamInvoiceShades;
