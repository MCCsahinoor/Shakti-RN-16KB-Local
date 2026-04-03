import {Text, View} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import {Colors, Fonts} from '../../../theme/theme';
import {StyleSheet} from 'react-native';
import {useCallback, useEffect, useState} from 'react';
import {PriceCategoryImage} from '../../../../domain/entities/PriceList/PriceCategoryImage';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {PriceListRepository} from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import {GetStockShadeListDataUseCase} from '../../../../domain/useCases/PriceList/StockShadeListData';
import {I_StockShade_List_Request} from '../../../../domain/repositories/IPriceList.repositories';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {ScrollView} from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomCards from '../../../components/CustomCards';
import {useFocusEffect} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import CommonHeader from '../DepotStock/Components/CommonHeader';

const ShadeList = ({navigation, route}: any) => {
  const [priceListItem, setPriceListItem] = useState<PriceCategoryImage | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const StockShadeUseCase = new GetStockShadeListDataUseCase(priceRepository);
  const [stockShadeList, setstockShadeList] = useState<any>(null);
  const [selectedProductList, setselectedProductList] = useState<any>(null);
  const [selectedShadetList, setselectedShadetList] = useState<any>([]);

  const goToSKUList = () => {
    if (selectedShadetList && selectedShadetList.length === 0) {
      CommonToastModel('error', 'Please select at least one shade', 3000);
      return;
    }
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SKUList,
      params: {
        selectedShadetList: selectedShadetList,
      },
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (route?.params?.priceListItem as PriceCategoryImage) {
        setPriceListItem(route.params.priceListItem);
      }
      if (route?.params?.selectedProductList as any) {
        fetchStockShadeList(route?.params?.selectedProductList);
        setselectedProductList(route.params.selectedProductList);
      }
    }, [route?.params?.priceListItem, route?.params?.selectedProductList]),
  );

  const handleValueChanges = (isChecked: any, shade: any) => {
    if (isChecked) {
      selectedShadetList.push(shade);
    } else {
      const index = selectedShadetList.findIndex(
        (item: any) =>
          item.prd_code === shade.prd_code && item.shd_code === shade.shd_code,
      );
      selectedShadetList.splice(index, 1);
    }
    setselectedShadetList(selectedShadetList);
  };

  const fetchStockShadeList = async (productList: any) => {
    try {
      setIsLoading(true);
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const jsonList: any[] = [];
      productList.forEach((element: any) => {
        jsonList.push({paramcol: element.prd_code});
      });
      const stockShadeData = await StockShadeUseCase.execute({
        jsonstr: JSON.stringify(jsonList),
        keyword: '',
      });
      setstockShadeList(stockShadeData.data || []);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <View style={{flex: 1, backgroundColor: Colors.pageBackground}}>
      <CustomInnerPageHeader navigation={navigation} headerTitle={'Shade'} />
      <CommonHeader
        CategoryName={priceListItem?.cg_name}
        ProductName={priceListItem?.oec_desc}
        BrandName={route?.params?.priceListItem?.oeb_desc}
      />
      {isLoading ? (
        <View style={{marginHorizontal: 10, marginTop: 10}}>
          <CustomShimmerEffect
            count={10}
            height={50}
            width="100%"
            borderRadius={10}
          />
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.listScrollView}
          contentContainerStyle={styles.listContentContainer}>
          {stockShadeList?.map((item: any, i: number) => (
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
                <Text style={styles.shadeText}>{item.shd_desc}</Text>
              </LinearGradient>
            </View>
          ))}
        </ScrollView>
      )}
      <View>
        <CustomButton
          title="Proceed"
          onPress={() => goToSKUList()}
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
  shadeText: {
    marginLeft: 25,
    marginBottom: 8,
    marginTop: -2,
    fontSize: 12,
    color: Colors.textColor,
  },
});

export default ShadeList;
