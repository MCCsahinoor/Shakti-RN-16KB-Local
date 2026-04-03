import React, {useCallback, useEffect, useState} from 'react';
import {View, Text, Dimensions, Image, StyleSheet} from 'react-native';
import CategorySelector from './Components/CategorySelector';
import BrandSelector from './Components/BrandSelector';
import {useFocusEffect} from '@react-navigation/native';
import styles from './style';
import ColorShadeCard from './Components/ColorShadeCard';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {ColorCatalogueRepository} from '../../../../infrastructure/repositories/utility/ColorCatalogueRepository';
import {GetShadeListUseCase} from '../../../../domain/useCases/colorCatalogue/ShadeList.usecase';
import {GetBrandListUseCase} from '../../../../domain/useCases/colorCatalogue/BrandList.usecase';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {setFilter, toggleFilter} from '../../../store/reducers/filterSlice';
import {CommonToastModel} from '../../../utils/ToastMessageModel';
import {Colors, Fonts} from '../../../theme/theme';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFilters, {IFilterItem} from '../../../components/CustomFilters';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import NoDataFound from '../../../components/NoDataFound';
import {AuthRepository} from '../../../../infrastructure/repositories/AuthRepository/AuthRepository';
import {GetUserDetailsUseCase} from '../../../../domain/useCases/auth/userDetailsStore/GetUserDetails.UseCase';
import {GetCategoryListUseCase} from '../../../../domain/useCases/colorCatalogue/CatagoryList.usecase';
import {useUserDetails} from '../../../hooks/userDetailsHooks';
import ItemShimmer from './Components/ItemShimmer';
const windowHeight = Dimensions.get('window').height;
interface BaseShadeItem {
  shade_code: string;
  shade_name: string;
  shade_color_r: number;
  shade_color_g: number;
  shade_color_b: number;
  shade_card_desc: string;
}
interface ProcessedShadeItem extends BaseShadeItem {
  key: string;
  backgroundColor: string;
}

const ColorCatalogue = ({navigation}: any) => {
  const authRepository = new AuthRepository();
  const getUserDetailsUseCase = new GetUserDetailsUseCase(authRepository);
  const dispatch = useDispatch<AppDispatch>();
  const {isOpen} = useSelector((state: RootState) => state.filter);
  const shadeList = new ColorCatalogueRepository();
  const shadeListData = new GetShadeListUseCase(shadeList);
  const brandList = new ColorCatalogueRepository();
  const brandListData = new GetBrandListUseCase(brandList);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedBrand, setSelectedBrand] = useState<string>('');
  const [selectedCategoryObj, setSelectedCategoryObj] = useState<any>(null);
  const [selectedBrandObj, setSelectedBrandObj] = useState<any>(null);
  const [showLoader, setShowLoader] = useState<boolean>(false);
  const [shadeListItem, setColorItemShade] = useState<ProcessedShadeItem[]>([]);
  const [searchColorShade, setSearchColorShade] = useState('');
  const [FlatListShowLoader, setFlatListShowLoader] = useState(false);
  const [categorySheetVisible, setCategorySheetVisible] = useState(false);
  const [brandSheetVisible, setBrandSheetVisible] = useState(false);
  const [isApiCall, setIsApiCall] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [isBrandLoading, setIsBrandLoading] = useState(false);
  const {loadMoreData, hasMore, loadMore, resetLoadMore} = useSearchAndLoadMore(
    shadeListItem,
    [],
    {
      itemsPerPage: 18,
      onlyLoadMore: true,
    },
  );
  const {userDetails, fetchUserDetails} = useUserDetails();
  const [userDetailsData, setUserDetailsData] = useState<any>(null);
  useEffect(() => {
    if (!userDetailsData) {
      fetchUserDetails();
      setUserDetailsData(userDetails);
    }
  }, [userDetails]);

  useEffect(() => {
    if (selectedCategory && userDetailsData) {
      fetchBrands('');
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (
      selectedCategory?.trim() &&
      selectedBrand?.trim() &&
      (searchColorShade === '' || searchColorShade.length >= 3)
    ) {
      getAllshade();
    }
  }, [selectedCategory, selectedBrand, searchColorShade]);

  useFocusEffect(
    React.useCallback(() => {
      if (userDetailsData) {
        fetchCategories(userDetailsData);
      }
      dispatch(setFilter({isOpen: true}));
      resetLoadMore();
      return () => {
        setSelectedCategory('');
        setSelectedBrand('');
        setSelectedCategoryObj(null);
        setSelectedBrandObj(null);
        setColorItemShade([]);
      };
    }, [userDetailsData]),
  );

  const onRefresh = useCallback(() => {
    resetLoadMore();
  }, []);

  const fetchCategories = async (userData: any) => {
    try {
      setIsCategoryLoading(true);
      const depotCode = userData?.userDepot?.[0]?.appl_depot_code;
      if (!depotCode) {
        CommonToastModel('error', 'Depot code not found', 3000);
        return;
      }
      const repository = new ColorCatalogueRepository();
      const getCategoryListUseCase = new GetCategoryListUseCase(repository);

      const data = await getCategoryListUseCase.execute({
        depot_codes: [depotCode || ''],
        keyword: '',
      });

      const categoriesList = data.catalogueList.map((item: any) => ({
        ...item,
        isSelected: false,
      }));

      setCategories(categoriesList);

      if (selectedCategory) {
        const selected = categoriesList.find(
          (cat: any) => cat.id === selectedCategory,
        );
        if (selected) {
          setSelectedCategoryObj(selected);
        }
      }
    } catch (error: any) {
      CommonToastModel(
        'error',
        error.message || 'Failed to fetch categories',
        3000,
      );
    } finally {
      setIsCategoryLoading(false);
    }
  };

  const fetchBrands = async (keyword: string = '') => {
    try {
      setIsBrandLoading(true);
      const depotCode = userDetailsData?.userDepot?.[0]?.appl_depot_code;
      if (!depotCode) {
        CommonToastModel('error', 'Depot code not found', 3000);
        return;
      }

      const response = await brandListData.execute({
        depot_codes: [depotCode || ''],
        keyword: keyword,
        sort_by: '',
        category: selectedCategory ?? '',
        search_filters: [],
      });

      const brandList = response?.catalogueList || [];
      setBrands(brandList);

      if (selectedBrand) {
        const selected = brandList.find(
          (brand: any) => brand.id === selectedBrand,
        );
        if (selected) {
          setSelectedBrandObj(selected);
        } else {
          setSelectedBrandObj(null);
        }
      }
    } catch (error: any) {
      CommonToastModel('error', error.message, 3000);
    } finally {
      setIsBrandLoading(false);
    }
  };

  const processShadeList = (
    shadeList: BaseShadeItem[],
  ): ProcessedShadeItem[] => {
    return shadeList.map((shade, index) => ({
      ...shade,
      key: `${shade.shade_code}_${index}`,
      backgroundColor: `rgb(${shade.shade_color_r}, ${shade.shade_color_g}, ${shade.shade_color_b})`,
    }));
  };

  const groupShadesByCard = (
    shades: ProcessedShadeItem[],
  ): ProcessedShadeItem[] => {
    const groupedByShadeCard = shades.reduce(
      (acc: any, shade: ProcessedShadeItem) => {
        if (!acc[shade.shade_card_desc]) {
          acc[shade.shade_card_desc] = [];
        }
        acc[shade.shade_card_desc].push(shade);
        return acc;
      },
      {},
    );

    let allGroupedShades: ProcessedShadeItem[] = [];
    Object.keys(groupedByShadeCard).forEach(key => {
      allGroupedShades = allGroupedShades.concat(groupedByShadeCard[key]);
    });

    return allGroupedShades;
  };

  const getAllshade = async () => {
    if (!selectedBrand && !selectedCategory) return;
    try {
      setShowLoader(true);
      setIsApiCall(true);
      setColorItemShade([]);
      const getShadeListData = await shadeListData.execute({
        brand_id: selectedBrand,
        search_keyword: searchColorShade,
        shade_card_id: 0,
      });
      if (getShadeListData?.shadeList?.length > 0) {
        dispatch(setFilter({isOpen: false}));
        const processedShades = processShadeList(getShadeListData.shadeList);
        const groupedShades = groupShadesByCard(processedShades);
        setColorItemShade(groupedShades);
        resetLoadMore();
      } else {
        setColorItemShade([]);
      }
    } catch (err: any) {
      CommonToastModel('error', 'Something went wrong!', 3000);
      setColorItemShade([]);
    } finally {
      setShowLoader(false);
    }
  };

  const GetReachEnd = (ReachEnd: boolean) => {
    if (ReachEnd && hasMore) {
      setFlatListShowLoader(true);
      loadMore();
    } else {
      setFlatListShowLoader(false);
    }
  };

  const handleCategorySelect = (id: string, category: any) => {
    setSelectedCategory(id);
    setSelectedCategoryObj(category);
    setSelectedBrand('');
    setSelectedBrandObj(null);
    setBrands([]);
    setColorItemShade([]);
  };

  const handleBrandSelect = (id: string, brand: any) => {
    setSelectedBrand(id);
    setSelectedBrandObj(brand);
    setColorItemShade([]);
  };

  const handleCategoryCleared = () => {
    setSelectedCategory('');
    setSelectedCategoryObj(null);
    setSelectedBrand('');
    setSelectedBrandObj(null);
    setColorItemShade([]);
    setBrands([]);
  };

  const handleBrandCleared = () => {
    setSelectedBrand('');
    setSelectedBrandObj(null);
    setColorItemShade([]);
  };

  const handleSearch = (val: string) => {
    setSearchColorShade(val);
    resetLoadMore();
  };

  const renderShimmerLoader = () => (
    <View style={{flex: 1, paddingHorizontal: 5}}>
      <View style={{padding: 5}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
            paddingVertical: 4,
            borderBottomWidth: 1,
            borderBottomColor: Colors.color_gray,
          }}>
          <Text
            style={[
              styles.filterParaTitle,
              {
                color: Colors.color_black,
                fontSize: 14,
                fontWeight: '500',
              },
            ]}>
            {'Colour shade from Berger Palette'}
          </Text>
        </View>
        <View style={{height: Dimensions.get('window').height - 150}}>
          {/* <View style={{ marginHorizontal: 5, marginTop: 5 }}>
            <CustomShimmerEffect
              count={5}
              height={100}
              width="100%"
              borderRadius={10}
            />
          </View> */}
          <ItemShimmer />
        </View>
      </View>
    </View>
  );

  const renderColorShadeList = () => (
    <View style={{flex: 1, paddingHorizontal: 5}}>
      <View style={{padding: 5}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
            paddingVertical: 4,
            borderBottomWidth: 1,
            borderBottomColor: Colors.color_gray,
          }}>
          <Text
            style={[
              styles.filterParaTitle,
              {
                color: Colors.color_black,
                fontSize: 14,
                fontWeight: '500',
              },
            ]}>
            {'Colour shade from Berger Palette'}
          </Text>
        </View>
        <View style={{height: Dimensions.get('window').height - 150}}>
          <ColorShadeCard
            loadedColorShadeList={loadMoreData}
            ReachEndFlag={GetReachEnd}
            onRefresh={onRefresh}
            showLoader={FlatListShowLoader}
            hasMore={hasMore}
            nestedScrollEnabled={true}
            onScroll={() => {
              if (isOpen) {
                dispatch(toggleFilter());
              }
            }}
          />
        </View>
      </View>
    </View>
  );

  const renderCategoryBrandPrompt = () => (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
      }}>
      <View style={{alignItems: 'center'}}>
        <Image
          source={require('../../../assets/images/colorCatelogue.png')}
          style={{
            height: 50,
            width: 50,
            resizeMode: 'contain',
            borderRadius: 8,
            marginBottom: 10,
          }}
        />
        <Text
          style={{
            fontSize: 16,
            color: Colors.color_black,
            fontFamily: Fonts.PoppinsRegular,
            textAlign: 'center',
            marginTop: 8,
          }}>
          Please select category and brand
        </Text>
      </View>
    </View>
  );

  const filterItems: IFilterItem[] = [
    {
      id: 'Category',
      width: 'full',
      component: (
        <CategorySelector
          selectedCategory={selectedCategory}
          setSelectedCategory={id => {
            const category = categories.find(cat => cat.id === id);
            if (category) {
              handleCategorySelect(id, category);
            }
          }}
          isVisible={categorySheetVisible}
          setIsVisible={setCategorySheetVisible}
          onCategoryCleared={handleCategoryCleared}
          categories={categories}
          isLoading={isCategoryLoading}
          selectedCategoryObj={selectedCategoryObj}
        />
      ),
    },
    {
      id: 'Brand',
      width: 'full',
      component: (
        <BrandSelector
          selectedBrand={selectedBrand}
          setSelectedBrand={id => {
            const brand = brands.find(b => b.id === id);
            if (brand) {
              handleBrandSelect(id, brand);
            }
          }}
          selectedCategoryId={selectedCategory}
          isVisible={brandSheetVisible}
          setIsVisible={setBrandSheetVisible}
          onBrandCleared={handleBrandCleared}
          brands={brands}
          isLoading={isBrandLoading}
          onSearch={fetchBrands}
          selectedBrandObj={selectedBrandObj}
        />
      ),
    },
  ];

  const renderContent = () => {
    if (showLoader) {
      return renderShimmerLoader();
    }
    if (!selectedCategory || !selectedBrand) {
      return renderCategoryBrandPrompt();
    }
    if (loadMoreData?.length > 0) {
      return renderColorShadeList();
    }
    if (shadeListItem.length === 0) {
      return (
        <View
          style={{
            height: windowHeight - 200,
            marginTop: windowHeight / 8,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <NoDataFound isApiCall={showLoader} />
        </View>
      );
    }
    return null;
  };

  return (
    <View style={mainStyles.mainContainer}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Color Catalogue'}
        height={100}
      />
      <CustomFilters
        isOpen={isOpen}
        onToggle={() => dispatch(toggleFilter())}
        filterItems={filterItems}
        title="Search Filters"
        showLocalSearch={selectedCategory && selectedBrand ? true : false}
        onSearch={handleSearch}
      />
      <View style={{flex: 1}}>{renderContent()}</View>
    </View>
  );
};

const mainStyles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
});

export default ColorCatalogue;
