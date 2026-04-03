import {StyleSheet, Text, View} from 'react-native';
import {Colors, Fonts} from '../../../theme/theme';
import {useCallback, useEffect, useState} from 'react';
import {PriceCategoryImage} from '../../../../domain/entities/PriceList/PriceCategoryImage';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetProductListDataUseCase} from '../../../../domain/useCases/PriceList/ProductListData.UseCase';
import {PriceListRepository} from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import {ScrollView} from 'react-native-gesture-handler';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomCards from '../../../components/CustomCards';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import {useFocusEffect} from '@react-navigation/native';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CommonHeader from '../DepotStock/Components/CommonHeader';

const ProductList = ({navigation, route}: any) => {
  const [priceListItem, setPriceListItem] = useState<PriceCategoryImage | null>(
    null,
  );
  const authRepository = new AuthRepository();
  const [isLoading, setIsLoading] = useState(true);
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const StockProductUseCase = new GetProductListDataUseCase(priceRepository);
  const [stockProductList, setstockProductList] = useState<any>(null);
  const [selectedProductList, setselectedProductList] = useState<any>([]);

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.priceListItem as PriceCategoryImage) {
        fetchStockProductList();
        setPriceListItem(route.params.priceListItem);
      }
    }, [route?.params?.priceListItem]),
  );

  const fetchStockProductList = async () => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const stockProductData = await StockProductUseCase.execute({
        UserId: userDetails.userId,
        jsonstr: JSON.stringify([
          {paramcol: route?.params?.priceListItem?.oeb_id},
        ]),
      });

      setstockProductList(stockProductData.data);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const goToShadeList = () => {
    if (selectedProductList && selectedProductList.length === 0) {
      CommonToastModel('error', 'Please select at least one product', 3000);
      return;
    }
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.ShadeList,
      params: {
        priceListItem: priceListItem,
        selectedProductList: selectedProductList,
      },
    });
  };

  const handleValueChanges = (isChecked: any, product: any) => {
    if (isChecked) {
      selectedProductList.push(product);
    } else {
      const index = selectedProductList.findIndex(
        (item: any) => item.prd_code === product.prd_code,
      );
      selectedProductList.splice(index, 1);
    }
    setselectedProductList(selectedProductList);
  };

  return (
    <View style={{flex: 1, backgroundColor: Colors.pageBackground}}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'Product'} />
      <CommonHeader
        CategoryName={priceListItem?.cg_name}
        ProductName={priceListItem?.oec_desc}
        BrandName={route?.params?.priceListItem?.oeb_desc}
      />
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={10}
            height={35}
            width="100%"
            borderRadius={10}
          />
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.listScrollView}
            contentContainerStyle={styles.listContentContainer}>
            {stockProductList?.map((item: any, i: number) => (
              <View
                key={i}
                style={{
                  marginHorizontal: 10,
                  marginBottom: 10,
                }}>
                <LinearGradient
                  colors={[Colors.full_white, Colors.primary_tints_bg_10]}
                  style={styles.productItemCard}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 1}}>
                  <View
                    style={{
                      paddingVertical: 10,
                      paddingHorizontal: 10,
                    }}>
                    <BouncyCheckbox
                      fillColor={Colors.primary_shades_bg_5}
                      unFillColor={Colors.primary_tints_bg_10}
                      onPress={isChecked => handleValueChanges(isChecked, item)}
                      size={18}
                      innerIconStyle={{borderWidth: 1}}
                      iconStyle={{marginRight: -6, elevation: 2}}
                      text={item.prd_desc}
                      textStyle={styles.productText}
                    />
                  </View>
                </LinearGradient>
              </View>
            ))}
          </ScrollView>
          <View>
            <CustomButton
              title="Proceed"
              onPress={() => goToShadeList()}
              isAPICall={false}
              disabled={false}
              radius={0}
              fontSize={14}
              paddingVertical={10}
              paddingHorizontal={0}
              type="Flat"
              bgColor={Colors.primary_shades_bg_5}
              useGradient={true}
              gradientColors={[
                Colors.primary_shades_bg_2,
                Colors.primary_shades_bg_5,
              ]}
              iconName="arrow-right"
              iconFamily="FontAwesome"
              iconPosition="right"
            />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  listScrollView: {
    backgroundColor: Colors.pageBackground,
  },
  listContentContainer: {
    paddingVertical: 10,
  },
  productItemCard: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.primary_shades_bg_5 + '10',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  productText: {
    fontSize: 12,
    color: Colors.textColor,
    textDecorationLine: 'none',
    fontFamily: Fonts.PoppinsMedium,
    lineHeight: 16,
  },
  footerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: Colors.pageBackground,
  },
  container: {
    margin: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: '300',
    color: '#555',
    fontFamily: Fonts.PoppinsMedium,
    marginBottom: 4,
  },
  value: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.color_black,
    fontFamily: Fonts.PoppinsRegular,
  },
  linearGradient: {
    borderRadius: 10,
    padding: 20,
  },
});

export default ProductList;
