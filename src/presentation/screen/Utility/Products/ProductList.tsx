import { Image, Pressable, ScrollView, Text, View } from "react-native";
import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import styles from './style';
import ProductWithDetailsCard from "./Component/productWithDetailsCard";
import Ionicons from "react-native-vector-icons/Ionicons";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import CategoriesFilterList from "./Component/categoriesFilterList";
import ProductFilter from "./Component/productFilter";
import { ColorCatalogueRepository } from "../../../../infrastructure/repositories/utility/ColorCatalogueRepository";
import { GetBrandListUseCase } from "../../../../domain/useCases/colorCatalogue/BrandList.usecase";
import { ProductRepository } from "../../../../infrastructure/repositories/utility/ProductsRepository";
import { GetCategoryDetailsUseCase } from "../../../../domain/useCases/Products/CategoryDetails.usecase";
import { GetSortByLovUseCase } from "../../../../domain/useCases/Products/SortByLov.usecase";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import { Colors } from "../../../theme/theme";
import NoDataFound from "../../../components/NoDataFound";
import CustomBottomSheet from "../../../components/CustomBottomSheet";
import { useUserDetails } from "../../../hooks/userDetailsHooks";
import { useFocusEffect } from "@react-navigation/native";

interface ProductListProps {
    route: any;
    navigation: any;
}

const EsambandhProductList: React.FC<ProductListProps> = ({ route, navigation }) => {
    const { categorieId } = route.params;
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [showCategoryLoader, setShowCategoryLoader] = useState(false);
    const [showProductLoader, setShowProductLoader] = useState(false);
    const [getCategoryDetails, setCategoryDetails] = useState<any>(null);
    const [getAllProduct, setAllProduct] = useState<any[]>([]);
    const [getSelectedFilterData, setSelectedFilterData] = useState<any[]>([]);
    const [showLoader, setShowLoader] = useState(false);
    const [elementVisible, setElementVisible] = useState(true);
    const [getSortLov, setSortLov] = useState<any[]>([]);
    const [errors, setErrors] = useState<any[]>([]);
    const [getSelectedSortLov, setSelectedSortLov] = useState<any>(null);
    const [getRawinitFilter, setRawinitFilter] = useState<{ [key: string]: string[] }>({});
    const [getChangeCategories, setChangeCategories] = useState('');
    const [isCategorySheetVisible, setIsCategorySheetVisible] = useState(false);
    const [isFilterSheetVisible, setIsFilterSheetVisible] = useState(false);
    const [isApiCalled, setApiCalled] = useState(false);
    const [userDetailsData, setUserDetailsData] = useState<any>(null);

    const brandList = new ColorCatalogueRepository();
    const brandListData = new GetBrandListUseCase(brandList);
    const categoryDetailsRepo = new ProductRepository();
    const categoryDetailsData = new GetCategoryDetailsUseCase(categoryDetailsRepo);
    const sortByLovRepo = new ProductRepository();
    const sortByLovRepoData = new GetSortByLovUseCase(sortByLovRepo);

    useEffect(() => {
        if (!userDetailsData && userDetails) {
            setUserDetailsData(userDetails);
        }
    }, [userDetails]);

    useEffect(() => {
        if (!userDetails) {
            fetchUserDetails();
        }
    }, []);


    const fetchCategoryDetails = async (categorieId: any, userData: any) => {
        try {
            setShowCategoryLoader(true);
            const depotCode = userData?.userDepot?.[0]?.appl_depot_code;
            if (!depotCode) {
                CommonToastModel('error', 'Depot code not found', 3000);
                return;
            }
            const response = await categoryDetailsData.execute({
                depot_codes: [depotCode || ''],
                category_id: categorieId,
            });
            setShowLoader(true);
            const categoryDetail = response?.categoryDetails?.[0] || null;
            setCategoryDetails(categoryDetail);
        } catch (error: any) {
            setCategoryDetails(null);
            setShowLoader(false);
            CommonToastModel('error', error.message, 5000);
        } finally {
            setShowCategoryLoader(false);
        }
    };

    const fetchBrandList = async (categorieId: any, searchFilters: any, userData: any) => {
        if (!categorieId) return;
        try {
            setShowProductLoader(true);
            setApiCalled(false);
            const depotCode = userData?.userDepot?.[0]?.appl_depot_code;
            if (!depotCode) {
                CommonToastModel('error', 'Depot code not found', 3000);
                return;
            }
            const data: any = {
                depot_codes: [depotCode || ''],
                keyword: '',
                sort_by: getSelectedSortLov?.lov_code || '',
                category: categorieId,
                search_filters: searchFilters?.length ? searchFilters : []
            };
            const response = await brandListData.execute(data);
            const catalogueList = response?.catalogueList || [];
            setAllProduct(catalogueList);
        } catch (error: any) {
            setAllProduct([]);
            CommonToastModel('error', error.message, 5000);
        } finally {
            setApiCalled(true);
            setShowProductLoader(false);
        }
    };

    useEffect(() => {
        if (categorieId && userDetailsData) {
            GetSortByLovData();
            setChangeCategories(categorieId); // Save to state
            fetchCategoryDetails(categorieId, userDetailsData); // Get category data
            fetchBrandList(categorieId, [], userDetailsData);
            // Initial brand fetch
        }
    }, [categorieId, userDetailsData]);


    useEffect(() => {
        if (categorieId) {
            GetSortByLovData();
            setChangeCategories(categorieId);
        }
    }, [categorieId]);

    useFocusEffect(
        useCallback(() => {
            if (categorieId && userDetailsData) {
                fetchBrandList(categorieId, getSelectedFilterData, userDetailsData);
            }
        }, [categorieId, userDetailsData, getSelectedFilterData])
    );

    const GetSortByLovData = async () => {
        try {
            setShowProductLoader(true);
            const response = await sortByLovRepoData.execute();
            const sortByLovList = response?.sortByLovData || [];
            setSortLov(sortByLovList);
            setSelectedSortLov(sortByLovList[0]);
        } catch (error: any) {
            setSortLov([]);
            CommonToastModel('error', error.message, 5000);
        } finally {
            setShowProductLoader(false);
        }
    };

    const handleRemoveFilter = (value: string) => {
        setSelectedFilterData((prev) =>
            prev.filter((item: { value: string }) => item.value !== value)
        );
        const updatedRawFilters = { ...getRawinitFilter };
        for (const key in updatedRawFilters) {
            updatedRawFilters[key] = updatedRawFilters[key].filter(val => val !== value);
            if (updatedRawFilters[key].length === 0) {
                delete updatedRawFilters[key];
            }
        }
        setRawinitFilter(updatedRawFilters);
        fetchBrandList(getChangeCategories, convertToSearchFilters(updatedRawFilters), userDetailsData);
    };

    const productDetails = (id: string) => {
        navigation.navigate('ProductsDetails', { brandId: id });
    };

    const convertToSearchFilters = (input: { [key: string]: string[] }) => {
        const filters: { id: string; value: string }[] = [];
        Object.entries(input).forEach(([key, values]) => {
            values.forEach((value) => filters.push({ id: key, value }));
        });
        return filters;
    };

    const handleError = (index: number) => {
        const updatedErrors = [...errors];
        updatedErrors[index] = true;
        setErrors(updatedErrors);
    };

    const changeLov = (item: any) => {
        setSelectedSortLov(item);
    };

    const handleApplyFilters = (selectedFilters: any) => {
        const cleanedFilters = selectedFilters;
        setSelectedFilterData(convertToSearchFilters(cleanedFilters));
        setRawinitFilter(cleanedFilters);
        setIsFilterSheetVisible(false);
        fetchBrandList(getChangeCategories, convertToSearchFilters(cleanedFilters), userDetailsData);
    };

    const applyCategoriesFilter = (categorieId: string, type: string) => {
        setIsCategorySheetVisible(false)
        if (categorieId && userDetailsData) {
            //closeCategoriesBottomSheetRef()
            fetchCategoryDetails(categorieId, userDetailsData); //CATEGORIES API CALL
            fetchBrandList(categorieId, [], userDetailsData);  // BRANDS API CALL
            setChangeCategories(categorieId) // SET CATEGORIES ID ON LOCAL STATE
            // setSelectedCategoriesType(type) // SET CATEGORIES TYPE ON LOCAL STATE
        } else {
            CommonToastModel('error', 'No Category selected.', 2000);
        }
    };

    // useEffect(() => {
    //     fetchBrandList(getChangeCategories);
    // }, [getSelectedSortLov])
    useEffect(() => {
        if (getSelectedSortLov && userDetailsData && getChangeCategories) {
            fetchBrandList(getChangeCategories, getSelectedFilterData, userDetailsData);
        }
    }, [getSelectedSortLov]);


    useEffect(() => {
        fetchBrandList(getChangeCategories, getSelectedFilterData, userDetailsData);
    }, [getSelectedFilterData])


    return (
        <>
            <CustomInnerPageHeader navigation={navigation} headerTitle={'Explore Products'} height={100} />
            <View style={{ paddingHorizontal: 15, backgroundColor: '#fff' }}>
                <View style={{ width: '100%' }}>
                    {(showCategoryLoader || showProductLoader) ? (
                        <View style={{ display: 'flex', flexDirection: 'row' }}>
                            <View style={{ width: '30%', marginRight: 5, paddingTop: 15 }}>
                                <CustomShimmerEffect borderRadius={100} height={25} width={'100%'} count={1} />
                            </View>
                            <View style={{ width: '30%', marginRight: 5, paddingTop: 15 }}>
                                <CustomShimmerEffect borderRadius={100} height={25} width={'100%'} count={1} />
                            </View>
                            <View style={{ width: '30%', paddingTop: 15 }}>
                                <CustomShimmerEffect borderRadius={100} height={25} width={'100%'} count={1} />
                            </View>
                        </View>
                    ) : (
                        <View style={{ flexDirection: 'row', gap: 5, paddingBottom: 5, paddingTop: 15 }}>
                            <Pressable onPress={() => setIsCategorySheetVisible(true)}>
                                <View style={styles.filterBox}>
                                    <Text style={styles.filterText}>Categories</Text>
                                    <Ionicons name="filter-circle-outline" size={15} color={Colors.color_dark_gray} />
                                </View>
                            </Pressable>
                            <Pressable onPress={() => setIsFilterSheetVisible(true)}>
                                <View style={styles.filterBox}>
                                    <Text style={styles.filterText}>Filters</Text>
                                    <Ionicons name="options" size={15} color={Colors.color_dark_gray} />
                                </View>
                            </Pressable>
                            {elementVisible ? (
                                <Pressable onPress={() => setElementVisible(false)}>
                                    <View style={styles.filterBox}>
                                        <Text style={styles.filterText}>Sort By</Text>
                                        <Ionicons name="chevron-down" size={15} color={Colors.color_dark_gray} />
                                    </View>
                                </Pressable>
                            ) : (
                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                                    <View style={[styles.sortBox, { flexDirection: 'row', alignItems: 'center', gap: 5 }]}>
                                        {getSortLov.map((item, index) => (
                                            <Pressable key={index} onPress={() => changeLov(item)} style={{
                                                backgroundColor: item.lov_code === getSelectedSortLov?.lov_code ? Colors.GreenColor : 'white',
                                                padding: item.lov_code === getSelectedSortLov?.lov_code ? 5 : 0,
                                                borderRadius: item.lov_code === getSelectedSortLov?.lov_code ? 5 : 0,
                                            }}>
                                                {errors[index] ? (
                                                    <Image source={{}} style={{
                                                        width: 18,
                                                        height: 18,
                                                        tintColor: item.lov_code === getSelectedSortLov?.lov_code ? '#fff' : '#000',
                                                    }} />
                                                ) : (
                                                    <Image
                                                        source={{ uri: item.lov_field1_value }}
                                                        style={{
                                                            width: 18,
                                                            height: 18,
                                                            tintColor: item.lov_code === getSelectedSortLov?.lov_code ? '#fff' : '#000',
                                                        }}
                                                        onError={() => handleError(index)}
                                                    />
                                                )}
                                            </Pressable>
                                        ))}
                                    </View>
                                    <Pressable onPress={() => setElementVisible(true)}>
                                        <FontAwesome name='times-circle' size={20} color={Colors.color_red} />
                                    </Pressable>
                                </View>
                            )}
                        </View>
                    )}
                </View>
            </View>
            <ScrollView style={{ backgroundColor: '#fff' }}>
                <View style={styles.container}>
                    {showCategoryLoader ? (
                        <CustomShimmerEffect borderRadius={10} height={50} width={'80%'} count={1} />
                    ) : getCategoryDetails && (
                        <>
                            <Text style={styles.headerText}>{getCategoryDetails.name}</Text>
                            <Text style={styles.paraText}>{getCategoryDetails.description}</Text>
                        </>
                    )}
                    <View style={{ paddingTop: 5 }}>
                        <View style={{ backgroundColor: 'white', marginTop: 10, display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }} >
                            {getSelectedFilterData && getSelectedFilterData.length > 0 && getSelectedFilterData.map((item: any, index: number) => (
                                <View
                                    key={index}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        paddingHorizontal: 10,
                                        paddingVertical: 0,
                                        borderRadius: 100,
                                        borderWidth: 1,
                                        borderColor: Colors.color_gray,
                                        marginBottom: 5,
                                        marginRight: 5,
                                        alignSelf: 'baseline',
                                    }}
                                >
                                    <Text style={{ marginRight: 8, fontSize: 12 }}>{item.value}</Text>
                                    <Pressable onPress={() => handleRemoveFilter(item.value)}>
                                        <Text style={{ fontWeight: 'bold', color: Colors.color_medium_red, fontSize: 20 }}>×</Text>
                                    </Pressable>
                                </View>

                            ))}
                        </View>
                    </View>
                    {showProductLoader ? (
                        <View style={{ marginTop: 10 }}>
                            {[...Array(3)].map((_, idx) => (
                                <View key={idx} style={{ flexDirection: 'row', marginBottom: 10 }}>
                                    <View style={{ width: '30%', marginRight: 5 }}>
                                        <CustomShimmerEffect borderRadius={10} height={100} width={'100%'} count={1} />
                                    </View>
                                    <View style={{ width: '70%' }}>
                                        <CustomShimmerEffect borderRadius={10} height={100} width={'100%'} count={1} />
                                    </View>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <View style={{ marginTop: 10 }}>
                            {getAllProduct.length > 0 ? (
                                getAllProduct.map((item, index) => (
                                    <Suspense key={index} fallback={<View style={{ flexDirection: 'row', marginBottom: 10 }}>
                                        <View style={{ width: '30%', marginRight: 5 }}>
                                            <CustomShimmerEffect borderRadius={10} height={100} width={'100%'} count={1} />
                                        </View>
                                        <View style={{ width: '70%' }}>
                                            <CustomShimmerEffect borderRadius={10} height={100} width={'100%'} count={1} />
                                        </View>
                                    </View>}>
                                        <ProductWithDetailsCard
                                            key={index}
                                            navigation={navigation}
                                            productItem={item}
                                            onProductPress={productDetails}
                                        />
                                    </Suspense>
                                ))
                            ) : (
                                <NoDataFound
                                    isApiCall={isApiCalled}
                                    content="No Products Found"
                                    fontSize={16}
                                    lineHeight={22}
                                    color={Colors.color_gray}
                                />
                            )}

                        </View>
                    )}
                </View>
            </ScrollView>
            <CustomBottomSheet
                isVisible={isCategorySheetVisible}
                onClose={() => setIsCategorySheetVisible(false)}
                sheetTitle=""
                hideCloseButton={true}
            >
                <CategoriesFilterList
                    onPress={(id, type) => applyCategoriesFilter(id, type)}
                    selectedCategories={getChangeCategories}
                    onClose={() => setIsCategorySheetVisible(false)}
                />
            </CustomBottomSheet>
            <CustomBottomSheet
                isVisible={isFilterSheetVisible}
                onClose={() => setIsFilterSheetVisible(false)}
                sheetTitle=""
                hideCloseButton={true}
            >
                <ProductFilter
                    onPress={handleApplyFilters}
                    initialFilters={getRawinitFilter}
                    searchFilters={getCategoryDetails?.search_filters || []}
                    onClose={() => setIsFilterSheetVisible(false)}
                />
            </CustomBottomSheet>
        </>
    );
};

export default EsambandhProductList;
