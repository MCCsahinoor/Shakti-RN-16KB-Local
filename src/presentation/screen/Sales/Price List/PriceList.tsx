import { View } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomKeywordDropdown from '../../../components/AllInputs/CustomKeywordDropdown';
import { Colors } from '../../../theme/theme';
import CustomFilters, { IFilterItem } from '../../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import { setFilter, toggleFilter } from '../../../store/reducers/filterSlice';
import { getProductList } from '../Price List/services/ProductList.services';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import PriceListImage from './Components/PriceListImage';
import { PriceListRepository } from '../../../../infrastructure/repositories/PriceList/PriceListRespository';
import { GetProductCategoryUseCase } from '../../../../domain/useCases/PriceList/ProductCategory.UseCase';
import { PriceCategoryImage } from '../../../../domain/entities/PriceList/PriceCategoryImage';
import { GetProductShadeUseCase } from '../../../../domain/useCases/PriceList/ProductShade.UseCase';
import { ShadeDetailsProps } from '../../../../domain/entities/PriceList/ShadeDetails';
import { AuthRepository } from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import { GetUserDetailsUseCase } from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import PriceListShimmer from './Components/PriceListShimmer';
import { useFocusEffect } from '@react-navigation/native';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

const PriceList: React.FC<any> = ({ navigation, route }: any) => {
  const [productList, setProductList] = useState<any[]>([]);
  const [priceListImages, setpriceListImages] = useState<PriceCategoryImage[]>(
    [],
  );
  const [priceListShades, setpriceListShades] = useState<ShadeDetailsProps[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedShade, setselectedShade] = useState<any>(null);
  const { isOpen } = useSelector((state: RootState) => state.filter);
  const dispatch = useDispatch<AppDispatch>();
  const [isKeywordSearchLoading, setIsKeywordSearchLoading] =
    useState<boolean>(false);
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const priceRepository = new PriceListRepository();
  const ProductCategoryUseCase = new GetProductCategoryUseCase(priceRepository);
  const ProductShadeUseCase = new GetProductShadeUseCase(priceRepository);
  const [selectedShadetList, setselectedShadetList] = useState<any>([]);

  useFocusEffect(
    useCallback(() => {
      fetchProductImageList();
      dispatch(setFilter({ isOpen: false }));
      return () => {
        setpriceListImages([]);
        setSelectedProduct(null);
        setselectedShade(null);
      };
    }, []),
  );

  const fetchProductImageList = async () => {
    try {
      setIsLoading(true);
      const producData = await ProductCategoryUseCase.execute();
      const valueList = producData.data;
      setpriceListImages(valueList);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProductShadeList = async (Keyword: any) => {
    try {
      if (Keyword && Keyword.length > 2) {
        setIsKeywordSearchLoading(true);
        const userDetails = await getUserDetailsUseCase.execute();
        if (!userDetails) return;
        const productShade = await ProductShadeUseCase.execute({
          PrdCode: selectedProduct.PrdCode,
          ShdDesc: Keyword,
          UserId: userDetails.userId,
        });
        const shadeList = productShade?.data?.Ds?.[0]?.Value ?? [];
        setpriceListShades(shadeList);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsKeywordSearchLoading(false);
    }
  };

  const fetchProductList = async (SearchKey: any) => {
    try {
      if (SearchKey && SearchKey.length > 2) {
        setIsKeywordSearchLoading(true);
        const response = await getProductList(SearchKey);
        if (response.categoryList) {
          setProductList(response.categoryList);
        } else {
          setProductList([]);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsKeywordSearchLoading(false);
    }
  };

  const onSelect = (selectedItem: any) => {
    setSelectedProduct(selectedItem);
    setselectedShadetList(selectedShadetList);
  };

  const onShadeSelect = (selectedSh: any) => {
    setselectedShade(selectedSh);
    setselectedShadetList(selectedShadetList);
  };

  const goToSKUList = () => {
    if (!selectedProduct) {
      CommonToastModel('error', 'Please select at least one product', 3000);
      return;
    }
    if (!selectedShade) {
      CommonToastModel('error', 'Please select at least one shade', 3000);
      return;
    }
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.SKUList,
      params: {
        selectedShadetList: [
          {
            prd_code: selectedProduct?.prd_code,
            shd_code: selectedShade?.shd_code,
          },
        ],
      },
    });
  };

  const handleReset = () => {
    setSelectedProduct(null);
    setselectedShade(null);
  };

  const filterItems: IFilterItem[] = [
    {
      id: 'Product',
      width: 'full',
      component: (
        <CustomKeywordDropdown
          label={'Product'}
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
          IsKeywordSearchLoading={isKeywordSearchLoading}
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
        onPress={() => goToSKUList()}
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
    <View style={{ marginBottom: 16 }}>
      <CustomPageHeader
        headerTitle={'Price List'}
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
        <View>
          <PriceListShimmer />
        </View>
      ) : (
        <PriceListImage images={priceListImages} navigation={navigation} />
      )}
    </View>
  );
};

export default PriceList;
