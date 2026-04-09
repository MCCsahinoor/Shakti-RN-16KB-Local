import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { Colors, Fonts, FontSize } from '../../../theme/theme';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomDropdown from '../../../components/AllInputs/CustomDropdown';
import { FormulaAndQuoteRepository } from '../../../../infrastructure/repositories/CBTintMaster/FormulaAndQuote/FormulaAndQuote.repository';
import { ShadecardUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/Shadecard.useCase';
import { useUserDetails } from '../../../hooks/userDetailsHooks';
import {
  I_CheckAccess_Req,
  I_CheckAccess_Res,
  I_GetFormulaData_Request,
  I_GetFormulaData_Res,
  I_GetPackSize_Request,
  I_GetPackSize_Res,
  I_GetProductList_Request,
  I_GetProductList_Res,
  I_GetShadecard_Vr1_Request,
  I_ShadeSearch_Request,
  I_ShadeSearch_Res,
  IQuotationLogDetailsFinalResponse,
} from '../../../../domain/repositories/CBTintMaster/IFormulaAndQuoteRepositories';
import { ShadecardEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/Shadecard.entities';
import CustomKeywordShadeDropdown from '../../../components/AllInputs/CustomKeywordShadeDropdown';
import { ShadeSearchUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/ShadeSearch.useCase';
import { ShadeSearchEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/ShadeSearch.entities';
import { GetProductUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetProduct.useCase.ts';
import { ProductListEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/ProductList.entities.ts';
import { GetPackSizeUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetPackSize.useCase.ts';
import { SKUListEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/SKUList.entities.ts';
import LinearGradient from 'react-native-linear-gradient';
import CustomFullPageModal from '../../../components/CustomFullPageModal.tsx';
import { CommonToastModel } from '../../../utils/ToastMessageModel.tsx';
import FormulaCreate from './components/formulaCreate.tsx';
import { GetFormulaDataUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetFormulaData.useCase.ts';
import { FormulaGenerateEntities } from '../../../../domain/entities/CBTintMaster/FormulaAndQuote/FormulaGenerate.entities.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes.ts';
import { styles } from './ColorMixer.style';
import { colorMixerQuotationDetailsContext } from '../../../context/ColorMixerQuotationDetailsContext.tsx';
import { generateGUID } from '../../../utils/generateGUID.ts';
import { GetAccessUseCase } from '../../../../domain/useCases/CBTintMaster/FormulaAndQuote/GetAccrss.useCase.ts';
import FullPageVideoPlayer from './components/fullPageVideoPlayer.tsx';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect.tsx';
import {
  hideAlert,
  showAlertWithCallbacks,
} from '../../../store/reducers/alertSlice.ts';
import { AppDispatch } from '../../../store/index.ts';
import { useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';

// Interface for grouped formulas
interface GrpFormulas {
  grpName: string;
  base_sku_code: string;
  baseMrp: number;
  baseMrp_tax: number;
  clr_tax: number;
  total: number;
  quantity: number;
  clr_sku_mrp_yn?: string;
  base_sku_mrp_yn?: string;
  clr: (FormulaGenerateEntities & { isCollapsed: boolean })[];
  shadeData: {
    scb_clr_code: string;
    scb_clr_name: string;
    RGB: string;
  };
  uniqueId: string;
  finalPrice: number;
}

const formulaAndQuoteRepository = new FormulaAndQuoteRepository();
const shadecardUseCase = new ShadecardUseCase(formulaAndQuoteRepository);
const shadeSearchUseCase = new ShadeSearchUseCase(formulaAndQuoteRepository);
const getProductUseCase = new GetProductUseCase(formulaAndQuoteRepository);
const getPackSizeUseCase = new GetPackSizeUseCase(formulaAndQuoteRepository);
const getFormulaDataUseCase = new GetFormulaDataUseCase(
  formulaAndQuoteRepository,
);
const getAccessUseCase = new GetAccessUseCase(formulaAndQuoteRepository);

const ColorMixerFormulaAndQuote: React.FC = ({ navigation }: any) => {
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
  const [shadecardDataList, setShadecardDataList] = useState<
    ShadecardEntities[]
  >([]);
  const [selectedType, setSelectedType] = useState<ShadecardEntities | null>(
    null,
  ); // SHADE CARD DETAILS
  const [shadeApiCalled, setShadeApiCalled] = useState<boolean>(false);
  const [shadeSearchDataList, setShadeSearchDataList] = useState<
    ShadeSearchEntities[]
  >([]);
  const [selectedShade, setSelectedShade] =
    useState<ShadeSearchEntities | null>(null);
  const [shadeSearchLoading, setShadeSearchLoading] = useState<boolean>(false);
  const [productDataList, setProductDataList] = useState<ProductListEntities[]>(
    [],
  );
  const [selectedProduct, setSelectedProduct] =
    useState<ProductListEntities | null>(null);
  const [productApiCalled, setProductApiCalled] = useState<boolean>(false);
  const [packSizeDataList, setPackSizeDataList] = useState<SKUListEntities[]>(
    [],
  );
  const [selectedPackSize, setSelectedPackSize] =
    useState<SKUListEntities | null>(null);
  const [shareLogModal, setShareLogModal] = useState(false);
  const [groupedData, setGroupedData] = useState<GrpFormulas[]>([]);
  const [generateFormulaLoading, setGenerateFormulaLoading] =
    useState<boolean>(false);
  const [
    ifColorMixerHasFormulaConfictBASE,
    setIfColorMixerHasFormulaConfictBASE,
  ] = useState<boolean>(false);
  const [
    ifColorMixerHasFormulaConfictCOLOURANT,
    setIfColorMixerHasFormulaConfictCOLOURANT,
  ] = useState<boolean>(false);
  const { clearCart, selectedColorPlate, calculateTotalFormula } =
    colorMixerQuotationDetailsContext();
  const [accessModalVisible, setAccessModalVisible] = useState(false);
  const [validationLoader, setValidationLoader] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails, isLoading]);


  useFocusEffect(
    useCallback(() => {
      fetchAccessRequest();
      fetchShadecard();
      setValidationLoader(true); 
      return () => {
        dispatch(hideAlert());
      }
    }, [userDetailsData]),
  );

  const fetchAccessRequest = async () => {
    if (userDetailsData) {
      try {
        const data: I_CheckAccess_Req = {
          dealer_code: userDetailsData.default_dlr_code,
          // "dealer_code": "59615",
        };
        const res: I_CheckAccess_Res = await getAccessUseCase.execute(data);
        if (res.data.length > 0) {
          if (res.data[0].ValidateStatus === '0') {
            dispatch(
              showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Confirm Action',
                subHeaderText: res.data[0].Msg,
                confirmActionButtonText: 'OK',
                skipButtonText: 'No',
                allowSkip: false,
                iconName: 'alert',
                onConfirm: () => { 
                  navigation.replace('DrawerStack', {
                    screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                  });
                },
                onSkip: () => {
                  dispatch(hideAlert());
                },
              }) as any,
            );
          } else {
            setAccessModalVisible(true);
          }
        }
      } catch (error) {
        console.log(error);
      } finally {
        setValidationLoader(false);
      }
    }
  };

  const fetchShadecard = async () => {
    if (userDetailsData) {
      try {
        setShadeApiCalled(true);
        const data: I_GetShadecard_Vr1_Request = {
          dealer_code: userDetailsData.default_dlr_code,
          clr_code: '',
          clr_name: '',
          prd_code: '',
        };
        const res: IQuotationLogDetailsFinalResponse =
          await shadecardUseCase.execute(data);
        if (res.data.length > 0) {
          setShadecardDataList(res.data);
        } else {
          setShadecardDataList([]);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setShadeApiCalled(false);
      }
    }
  };

  // Search Shadecard
  const searchShade = async (keyword: string) => {
    try {
      setShadeSearchLoading(true);
      const data: I_ShadeSearch_Request = {
        dealer_code: userDetailsData.default_dlr_code,
        keyword: keyword,
        shade_card: selectedType?.SCB_Shade_Card ?? '',
        prd_code: '',
      };
      const res: I_ShadeSearch_Res = await shadeSearchUseCase.execute(data);
      if (res.data.length > 0) {
        setShadeSearchDataList(res.data);
      } else {
        setShadeSearchDataList([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setShadeSearchLoading(false);
    }
  };

  // Search Product
  const searchProduct = async (keyword: string) => {
    try {
      setProductApiCalled(true);
      const data: I_GetProductList_Request = {
        dealer_code: userDetailsData.default_dlr_code,
        clr_code: selectedShade?.SCB_Clr_Code ?? '',
        clr_name: selectedShade?.SCB_Clr_Name ?? '',
        shd_card: selectedShade?.BC_Shade_Card ?? '',
        keyword: keyword,
      };
      const res: I_GetProductList_Res = await getProductUseCase.execute(data);
      if (res.data.length > 0) {
        setProductDataList(res.data);
      } else {
        setProductDataList([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setProductApiCalled(false);
    }
  };

  // Fetch Pack Size
  useEffect(() => {
    if (selectedProduct) {
      try {
        const data: I_GetPackSize_Request = {
          dealer_code: userDetailsData.default_dlr_code,
          base: selectedProduct?.PRD_Code ?? '',
        };
        const getPackSizes = async () => {
          const res: I_GetPackSize_Res = await getPackSizeUseCase.execute(data);
          if (res.data.length > 0) {
            setPackSizeDataList(res.data);
          } else {
            setPackSizeDataList([]);
          }
        };
        getPackSizes();
      } catch (error) {
        console.log(error);
      }
    }
  }, [selectedProduct]);

  // Tack Action
  const tackAction = (action: 'formula' | 'quote' | 'reset') => {
    if (action === 'formula') {
      if (
        selectedType &&
        selectedShade &&
        selectedProduct &&
        selectedPackSize
      ) {
        getFormulaData('formula');
      } else {
        CommonToastModel('error', 'Please select all the fields', 3000);
      }
    } else if (action === 'quote') {
      if (selectedType && selectedShade && selectedProduct) {
        getFormulaData('quote');
      } else {
        CommonToastModel('error', 'Please select all the fields', 3000);
      }
    } else if (action === 'reset') {
      setSelectedType(null);
      setSelectedShade(null);
      setSelectedProduct(null);
      setSelectedPackSize(null);
      setShadeSearchDataList([]);
      setProductDataList([]);
      setPackSizeDataList([]);
      clearCart();
    }
  };

  // Fetch Formula Data
  const getFormulaData = async (action: 'formula' | 'quote') => {
    try {
      setGenerateFormulaLoading(true);
      const data: I_GetFormulaData_Request = {
        dealer_code: userDetailsData.default_dlr_code,
        clr_code: selectedShade?.SCB_Clr_Code ?? '',
        clr_name: selectedShade?.SCB_Clr_Name ?? '',
        prd: selectedProduct?.PRD_Code ?? '',
        sku: selectedPackSize?.SKU_Code ?? '',
      };
      const res: I_GetFormulaData_Res = await getFormulaDataUseCase.execute(
        data,
      );
      const groupedData = groupingFormulas(res.data);
      if (groupedData) {
        if (action === 'formula') {
          setShareLogModal(true);
          setGroupedData(groupedData);
        } else if (action === 'quote') {
          navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.ColorMixerFormulaAndQuoteDetails,
            params: {
              selectedPackSize,
              selectedType,
              selectedShade,
              selectedProduct,
              groupedData,
            },
          });
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setGenerateFormulaLoading(false);
    }
  };

  // Grouping Formulas
  const groupingFormulas = (data: FormulaGenerateEntities[]) => {
    let grpFormulas: { [key: string]: GrpFormulas } = {};
    let hasConflictBASE = false;
    let hasConflictCOLOURANT = false;

    data.forEach(item => {
      const baseSkuDesc = item.BASE_SKU_Desc;
      if (grpFormulas.hasOwnProperty(baseSkuDesc)) {
        grpFormulas[baseSkuDesc].total =
          item.CLR_SKU_MRP + grpFormulas[baseSkuDesc].total;
        grpFormulas[baseSkuDesc].clr.push({
          ...item,
          isCollapsed: false,
        } as FormulaGenerateEntities & { isCollapsed: boolean });
      } else {
        grpFormulas[baseSkuDesc] = {
          grpName: baseSkuDesc,
          base_sku_code: item.BASE_SKU_Code,
          baseMrp: item.BASE_SKU_MRP,
          baseMrp_tax: item.BASE_SKU_GST,
          clr_tax: item.CLR_SKU_GST,
          total: 0,
          quantity: 1,
          clr_sku_mrp_yn: item.CLR_SKU_MRP_YN,
          base_sku_mrp_yn: item.BASE_SKU_MRP_YN,
          clr: [],
          finalPrice: item.BASE_SKU_MRP + item.CLR_SKU_MRP,
          shadeData: {
            scb_clr_code: item.CLR_SKU_Code,
            scb_clr_name: item.CLR_SKU_Desc,
            RGB: item.RGBCode,
          },
          uniqueId: generateGUID(),
        };
        grpFormulas[baseSkuDesc].total =
          item.CLR_SKU_MRP + grpFormulas[baseSkuDesc].total;
        grpFormulas[baseSkuDesc].clr.push({
          ...item,
          isCollapsed: false,
        } as FormulaGenerateEntities & { isCollapsed: boolean });
        if (item.CLR_SKU_MRP_YN && item.CLR_SKU_MRP_YN.toLowerCase() === 'y') {
          hasConflictCOLOURANT = true;
        }
        if (
          item.BASE_SKU_MRP_YN &&
          item.BASE_SKU_MRP_YN.toLowerCase() === 'y'
        ) {
          hasConflictBASE = true;
        }
      }
    });
    // Update conflict states
    setIfColorMixerHasFormulaConfictBASE(hasConflictBASE);
    setIfColorMixerHasFormulaConfictCOLOURANT(hasConflictCOLOURANT);

    return Object.values(grpFormulas);
  };

  const navigateToCart = () => {
    if (selectedColorPlate.length > 0) {
      const paramsData = {
        customerDetails: selectedColorPlate,
      };
      navigation.navigate('MainStack', {
        screen: COMMON_APP_ROUTE_NAME.ColorMixerQuotationDetails,
        params: paramsData,
      });
    } else {
      Alert.alert(
        'No items in cart',
        'Please add items to cart before navigating to the cart',
      );
    }
  };

  return (
    <View style={{ ...styles.mainContainer }}>
      {/* Custom Header */}
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Color Formula'}
        borderRadius={10}
        showCartIcon={true}
        cartCount={selectedColorPlate.length || 0}
        onCartPress={navigateToCart}
        showVideoIcon={true}
        onVideoPress={() => setAccessModalVisible(true)}
      />

      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}>
        {validationLoader ? (
          <CustomShimmerEffect
            count={5}
            height={100}
            width="100%"
            borderRadius={8}
          />
        ) : (
          <>
            {/* Step 1: Choose Shadecard */}
            <View style={styles.stepCard}>
              <LinearGradient
                  style={{ borderRadius: 8 }}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <View style={styles.stepHeader}>
                  <View style={styles.stepBadge}>
                    <Text style={styles.stepNumber}>1</Text>
                  </View>
                  <View style={styles.stepTitleContainer}>
                    <Text style={styles.stepTitle}>Choose Shadecard</Text>
                    <Text style={styles.stepSubtitle}>
                      Select your color palette
                    </Text>
                  </View>
                </View>
              </LinearGradient>
                <View style={{ padding: 10 }}>
                <CustomDropdown
                  label="Shadecard"
                  dataList={shadecardDataList}
                  selectedValue={selectedType}
                  setSelectedValue={setSelectedType}
                  lovValue={'SCB_Shade_Card'}
                  requiredStar={true}
                  showLoaderContent={shadeApiCalled}
                  readOnly={shadeApiCalled}
                />
              </View>
            </View>

            {/* Step 2: Choose Color */}
            <View style={styles.stepCard}>
              <LinearGradient
                  style={{ borderRadius: 8 }}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <View style={styles.stepHeader}>
                  <View style={[styles.stepBadge]}>
                    <Text style={[styles.stepNumber]}>2</Text>
                  </View>
                  <View style={styles.stepTitleContainer}>
                    <Text style={[styles.stepTitle]}>Find Your Color</Text>
                    <Text style={styles.stepSubtitle}>
                      Explore Shades That Match Your Style
                    </Text>
                  </View>
                </View>
              </LinearGradient>
                <View style={{ padding: 10 }}>
                <CustomKeywordShadeDropdown
                  label={'Shade'}
                  requiredStar={true}
                  dataList={shadeSearchDataList}
                  setSelectedValue={setSelectedShade}
                  selectedValue={selectedShade}
                  onKeywordChanged={(keyword: string) => searchShade(keyword)}
                  lovValue={'SCB_Clr_Name'}
                  readOnly={false}
                  IsKeywordSearchLoading={shadeSearchLoading}
                  customRenderItem={(item: ShadeSearchEntities) => {
                    return (
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}>
                        <View
                          style={{
                            width: 32,
                            height: 32,
                            backgroundColor: 'rgb(' + item.RGBCode + ')',
                            borderWidth: 1,
                            borderColor: Colors.color_dark_gray + 50,
                            borderRadius: 0,
                          }}></View>
                        <View style={{ marginLeft: 5 }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: Fonts.PoppinsMedium,
                              color: Colors.color_black,
                              lineHeight: 18,
                            }}>
                            {item.SCB_Clr_Name}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: Fonts.PoppinsRegular,
                              color: Colors.color_black,
                              lineHeight: 18,
                            }}>
                            {item.SCB_Clr_Code}
                          </Text>
                        </View>
                      </View>
                    );
                  }}
                />
              </View>
            </View>

            {/* Step 3: Product Details */}
            <View style={styles.stepCard}>
              <LinearGradient
                  style={{ borderRadius: 8 }}
                colors={[
                  Colors.primary_shades_bg_3,
                  Colors.primary_shades_bg_5,
                ]}>
                <View style={styles.stepHeader}>
                  <View style={[styles.stepBadge]}>
                    <Text style={[styles.stepNumber]}>3</Text>
                  </View>
                  <View style={styles.stepTitleContainer}>
                    <Text style={[styles.stepTitle]}>Choose Product</Text>
                    <Text style={styles.stepSubtitle}>
                      Select the Perfect Fit for Your Needs
                    </Text>
                  </View>
                </View>
              </LinearGradient>
                <View style={{ padding: 10 }}>
                <CustomKeywordShadeDropdown
                  label={'Product'}
                  requiredStar={true}
                  dataList={productDataList}
                  setSelectedValue={setSelectedProduct}
                  selectedValue={selectedProduct}
                  onKeywordChanged={(keyword: string) => searchProduct(keyword)}
                  lovValue={'PRD_Desc'}
                  readOnly={false}
                  IsKeywordSearchLoading={productApiCalled}
                  customRenderItem={(item: ProductListEntities) => {
                    return (
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}>
                        <View style={{ marginLeft: 5 }}>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: Fonts.PoppinsMedium,
                              color: Colors.color_black,
                              lineHeight: 18,
                            }}>
                            {item.PRD_Desc}
                          </Text>
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: Fonts.PoppinsRegular,
                              color: Colors.color_black,
                              lineHeight: 18,
                            }}>
                            {item.PRD_Code}
                          </Text>
                        </View>
                      </View>
                    );
                  }}
                />
              </View>
            </View>

            {/* Step 4: Choose Pack Size */}
            {selectedProduct && (
              <View style={styles.stepCard}>
                <LinearGradient
                    style={{ borderRadius: 8 }}
                  colors={[
                    Colors.primary_shades_bg_3,
                    Colors.primary_shades_bg_5,
                  ]}>
                  <View style={styles.stepHeader}>
                    <View style={styles.stepBadge}>
                      <Text style={styles.stepNumber}>4</Text>
                    </View>
                    <View style={styles.stepTitleContainer}>
                      <Text style={styles.stepTitle}>Choose Pack Size</Text>
                      <Text style={styles.stepSubtitle}>
                        Choose How Much You Need
                      </Text>
                    </View>
                  </View>
                </LinearGradient>
                  <View style={{ padding: 10 }}>
                  <CustomDropdown
                    label="Pack Size"
                    dataList={packSizeDataList}
                    selectedValue={selectedPackSize}
                    setSelectedValue={setSelectedPackSize}
                    lovValue={'SKU_Desc'}
                    requiredStar={true}
                    showLoaderContent={false}
                    readOnly={false}
                    customRenderItem={(item: SKUListEntities) => {
                      return (
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}>
                          <Image
                            source={require('../../../assets/images/line-paint-bucket.png')}
                            style={{
                              width: 32,
                              height: 32,
                              resizeMode: 'contain',
                            }}
                          />
                          <View style={{ marginLeft: 5 }}>
                            <Text
                              style={{
                                fontSize: 12,
                                fontFamily: Fonts.PoppinsMedium,
                                color: Colors.color_black,
                                lineHeight: 18,
                              }}>
                              {item.SKU_Desc}
                            </Text>
                            {item.SKU_Pack_Size && (
                              <Text
                                style={{
                                  fontSize: 12,
                                  fontFamily: Fonts.PoppinsRegular,
                                  color: Colors.color_black,
                                  lineHeight: 18,
                                }}>
                                {item.SKU_Pack_Size}
                              </Text>
                            )}
                          </View>
                        </View>
                      );
                    }}
                  />
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>

      {!validationLoader && (
        <SafeAreaView>
          <View style={{ width: '100%' }}>
            <CustomButton
              title="RESET ALL"
              onPress={() => tackAction('reset')}
              isAPICall={false}
              disabled={false}
              radius={0}
              fontSize={14}
              paddingVertical={12}
              paddingHorizontal={24}
              type="Flat"
              bgColor={Colors.color_medium_gray}
              iconName="refresh"
              iconFamily="FontAwesome"
            />
          </View>
          <View style={styles.footerContainer}>
            <View style={{ width: '50%' }}>
              <CustomButton
                title="FORMULA"
                onPress={() => tackAction('formula')}
                isAPICall={generateFormulaLoading}
                disabled={generateFormulaLoading}
                radius={0}
                fontSize={14}
                paddingVertical={12}
                paddingHorizontal={24}
                type="Flat"
                bgColor={Colors.color_purple}
                iconName="science"
                iconFamily="MaterialIcons"
              />
            </View>
            <View style={{ flex: 1, width: '50%' }}>
              <CustomButton
                title="QUOTE"
                onPress={() => tackAction('quote')}
                isAPICall={generateFormulaLoading}
                disabled={generateFormulaLoading}
                radius={0}
                fontSize={14}
                paddingVertical={12}
                paddingHorizontal={24}
                type="Flat"
                bgColor={Colors.color_medium_red}
                iconName="calculate"
                iconFamily="MaterialIcons"
              />
            </View>
          </View>
        </SafeAreaView>
      )}

      <CustomFullPageModal
        visible={shareLogModal}
        onClose={() => setShareLogModal(false)}
        title={'Formula Details'}
        headerIconFamily="MaterialCommunityIcons"
        headerIconName="cube-outline">
        <FormulaCreate
          data={groupedData}
          packSize={selectedPackSize}
          shadeCard={selectedType}
          shade={selectedShade}
          product={selectedProduct}
        />
      </CustomFullPageModal>

      <CustomFullPageModal
        visible={accessModalVisible}
        onClose={() => setAccessModalVisible(false)}
        title={'Formula/Quote Video'}
        headerIconFamily="MaterialCommunityIcons"
        headerIconName="file-video-outline">
        <FullPageVideoPlayer
          source="https://bpilmobile.bergerindia.com/VIRTUAL_DOCS/cbtint/cbtintvideo.mp4"
          autoPlay={true}
          loop={true}
          muted={true}
          controls={true}
          onError={error => console.log('Video error:', error)}
        />
      </CustomFullPageModal>
    </View>
  );
};

export default ColorMixerFormulaAndQuote;
