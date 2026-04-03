import { View } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import CustomKeywordDropdown from '../../../components/AllInputs/CustomKeywordDropdown';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { Colors } from '../../../theme/theme';
import { useCallback, useEffect, useState } from 'react';
import { GetDepotStockProductUseCase } from '../../../../domain/useCases/DepotStock/DepotStockProductList.UseCase';
import { DepotStockRepository } from '../../../../infrastructure/repositories/DepotStock/DepotStockRepository';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import { PriceListRepository } from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import { GetProductCategoryUseCase } from '../../../../domain/useCases/PriceList/ProductCategory.UseCase';
import { PriceCategoryImage } from '../../../../domain/entities/PriceList/PriceCategoryImage';
import { useFocusEffect } from '@react-navigation/native';
import { GetProductShadeUseCase } from '../../../../domain/useCases/PriceList/ProductShade.UseCase';
import { ShadeDetailsProps } from '../../../../domain/entities/PriceList/ShadeDetails';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import DepotStockListImage from './Components/DepotStockImage';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import React from 'react';
import PriceListShimmer from '../Price List/Components/PriceListShimmer';

const DepotStockList: React.FC<any> = ({ navigation, route }: any) => {
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [isKeywordSearchLoading, setIsKeywordSearchLoading] =
    useState<boolean>(false);
  const [productList, setProductList] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const repository = new DepotStockRepository();
  const DepotStockProductUseCase = new GetDepotStockProductUseCase(repository);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const ProductCategoryUseCase = new GetProductCategoryUseCase(priceRepository);
  const [priceListImages, setpriceListImages] = useState<PriceCategoryImage[]>(
    [],
  );
  const ProductShadeUseCase = new GetProductShadeUseCase(priceRepository);
  const [priceListShades, setpriceListShades] = useState<ShadeDetailsProps[]>(
    [],
  );
  const [selectedShade, setselectedShade] = useState<any>(null);
  const [selectedShadetList, setselectedShadetList] = useState<any>([]);

  useEffect(() => {
    if (route?.params?.priceListImages as PriceCategoryImage) {
      setpriceListImages(route.params.priceListImages);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchProductImageList();
      return () => {
        setpriceListImages([]);
        setSelectedProduct(null);
        setselectedShade(null);
      };
    }, []),
  );

  const getProductList = async (searchKeyword: string) => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const data = await DepotStockProductUseCase.execute({
        UserId: userDetails.userId,
        PrdDesc: searchKeyword,
      });
      return data;
    } catch (error: any) {
      console.log(error);
    }
  };

  const fetchProductList = async (SearchKey: any) => {
    try {
      if (SearchKey && SearchKey.length > 2) {
        setIsKeywordSearchLoading(true);
        const response = await getProductList(SearchKey);
        setProductList(response.data || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsKeywordSearchLoading(false);
    }
  };

  const onSelect = (selectedItem: any) => {
    setSelectedProduct(selectedItem);
  };

  const fetchProductShadeList = async (Keyword: any) => {
    try {
      const userDetails = await getUserDetailsUseCase.execute();
      if (!userDetails) return;
      const productShade = await ProductShadeUseCase.execute({
        PrdCode: selectedProduct.PrdCode,
        ShdDesc: Keyword,
        UserId: userDetails.userId,
      });
      const shadeList = productShade?.data?.Ds?.[0]?.Value ?? [];
      setpriceListShades(shadeList);
    } catch (error) {
      console.log(error);
    }
  };

  const onShadeSelect = (selectedSh: any) => {
    setselectedShade(selectedSh);
    setselectedShadetList(selectedShadetList);
  };

  const fetchProductImageList = async () => {
    try {
      setIsLoading(true);
      const producData = await ProductCategoryUseCase.execute();
      const valueList = producData.data;
      setpriceListImages(valueList);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleReset = () => {
    setSelectedProduct(null);
    setselectedShade(null);
  };

  const DepotStockSkuList = () => {
    if (!selectedProduct) {
      CommonToastModel('error', 'Please select the product', 3000);
      return;
    }
    if (!selectedShade) {
      CommonToastModel('error', 'Please select the shade', 3000);
      return;
    }
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.DepotStockSkuList,
      params: {
        priceListItem: priceListImages,
        selectedShadetList: [
          {
            prd_code: selectedProduct?.prd_code,
            shd_code: selectedShade?.shd_code,
          },
        ],
        isFromDepotStockList: true,
      },
    });
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'Product',
      width: 'full',
      component: (
        <CustomKeywordDropdown
          label={' Product'}
          requiredStar={true}
          dataList={productList}
          setSelectedValue={value => {
            onSelect(value);
          }}
          selectedValue={
            productList?.find(
              item =>
                item?.prd_code?.toLowerCase() ===
                selectedProduct?.prd_code?.toLowerCase(),
            ) || {}
          }
          onKeywordChanged={(keyword: string) => {
            fetchProductList(keyword);
          }}
          lovValue={'prd_desc'}
          readOnly={false}
          IsKeywordSearchLoading={isKeywordSearchLoading}
        />
      ),
    },
    {
      id: 'Shade',
      width: 'full',
      component: (
        <CustomKeywordDropdown
          label={'Shade'}
          requiredStar={true}
          dataList={priceListShades}
          setSelectedValue={value => {
            onShadeSelect(value);
          }}
          selectedValue={
            priceListShades?.find(
              item =>
                item?.shd_code?.toLowerCase() ===
                selectedShade?.shd_code?.toLowerCase(),
            ) || {}
          }
          onKeywordChanged={(keyword: string) => {
            fetchProductShadeList(keyword);
          }}
          lovValue={'shd_desc'}
          readOnly={false}
          IsKeywordSearchLoading={false}
        />
      ),
    },
  ];

  const actionButtons = (
    <>
      <CustomButton
        title="Reset"
        onPress={handleReset}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Stroked"
        bgColor={Colors.primary_shades_bg_5}
        iconName="refresh"
        iconFamily="FontAwesome"
      />
      <CustomButton
        title="Search"
        onPress={() => {
          DepotStockSkuList();
        }}
        paddingVertical={8}
        paddingHorizontal={16}
        fontSize={14}
        disabled={false}
        isAPICall={false}
        radius={8}
        type="Flat"
        bgColor={Colors.primary_shades_bg_5}
        useGradient={true}
        gradientColors={[
          Colors.primary_shades_bg_2,
          Colors.primary_shades_bg_5,
        ]}
        iconName="search"
        iconFamily="FontAwesome"
        iconPosition="left"
      />
    </>
  );

  return (
    <View>
      <CustomPageHeader
        headerTitle={'Depot Stock'}
        navigation={navigation}
        height={100}
      />
      <CustomFilters
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        filterItems={filterItems}
        title="Search Filters"
        actionButtons={actionButtons}
        showLocalSearch={false}
      />
      {isLoading ? (
        <PriceListShimmer />
      ) : (
        <DepotStockListImage images={priceListImages} navigation={navigation} />
      )}
    </View>
  );
};
export default DepotStockList;
