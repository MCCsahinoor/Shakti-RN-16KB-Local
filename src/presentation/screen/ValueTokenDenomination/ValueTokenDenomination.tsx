import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, Text, View, useWindowDimensions, Image, Pressable } from 'react-native';
import CustomPageHeader from '../../components/Header/CustomPageHeader';
import { ValueTokenGetApplRegnUseCase } from '../../../domain/useCases/ValueToken/ValueTokenGetApplRegn.useCase';
import { ValueTokenDenominationRepository } from '../../../infrastructure/repositories/ValueToken/ValueTokenDenominationRepository';
import { ValueTokenGetProdDtlsUseCase } from '../../../domain/useCases/ValueToken/ValueTokenProductDetails.useCase';
import { ValueTokenProductsDenominationEntities } from '../../../domain/entities/ValueToken/ValueTokenDenomination/ValueTokenProducts.entities';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import CustomCards from '../../components/CustomCards';
import { Colors, Fonts } from '../../theme/theme';
import NoDataFound from '../../components/NoDataFound';
import { ValueTokenProductsDetailsEntities } from '../../../domain/entities/ValueToken/ValueTokenDenomination/ValueTokenProductsDetails.entities';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import ProductLoader from './Components/productLoader';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';

const ValueTokenDenominationRepo = new ValueTokenDenominationRepository();
const ValueTokenGetApplRegn = new ValueTokenGetApplRegnUseCase(ValueTokenDenominationRepo);
const ValueTokenGetProdDtls = new ValueTokenGetProdDtlsUseCase(ValueTokenDenominationRepo);

interface ValueTokenDenominationProps {
    navigation: any;
}

const ValueTokenDenomination: React.FC<ValueTokenDenominationProps> = ({ navigation }) => {
    const [categoryList, setCategoryList] = useState<ValueTokenProductsDenominationEntities[]>([]);
    const [isProductLoading, setIsProductLoading] = useState<boolean>(false);
    const numColumns = 2; // Number of columns in the grid
    const { width: screenWidth } = useWindowDimensions();
    const itemWidth = (screenWidth - 30) / numColumns;

    useEffect(() => {
        renderData()
    }, []);

    const renderData = async () => {
        const response = await ValueTokenGetApplRegn.execute();
        setIsProductLoading(true);
        renderProductDetails(response.data[0].Order)
    }

    const renderProductDetails = async (regn: string) => {
        try {
            const response = await ValueTokenGetProdDtls.execute({ regn: regn });
            if (response.data.length > 0) {
                setCategoryList(response.data)
            } else {
                setCategoryList([])
            }
        } catch (error: any) {
            CommonToastModel('error', error.Msg, 5000);
        } finally {
            setIsProductLoading(false);
        }
    }


    const OpenProductDetails = (data: ValueTokenProductsDetailsEntities[], CategoryImage: string, CategoryName: string) => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.ValueTokenProductDetails,
            params: {
                productData: data,
                categoryImage: CategoryImage,
                categoryName: CategoryName,
            }
        })
    }


    return (
        <View style={{ flex: 1, backgroundColor: Colors.pageBackground }}>
            <CustomPageHeader navigation={navigation} headerTitle={'Value Token Denomination'} height={100} />
            <ScrollView >
                {isProductLoading ? (
                    <ProductLoader />
                ) : (
                    <View style={styles.container}>
                        {categoryList && categoryList.length === 0 &&
                            <NoDataFound isApiCall={!isProductLoading} content={'No data available'} />
                        }
                        {categoryList && categoryList.length > 0 && categoryList.map((item, index) => (
                            <Pressable onPress={() => OpenProductDetails(item.ProductData, item.CategoryImage, item.CategoryName)} style={[styles.itemContainer, { width: itemWidth }]} key={index}>
                                <CustomCards >
                                    <View style={styles.categoryContainer}>
                                        <Image source={{ uri: item.CategoryImage }} style={styles.categoryImage} />
                                        <Text style={styles.categoryContainerName}>{item.CategoryName}</Text>
                                    </View>
                                </CustomCards>
                            </Pressable>
                        ))}
                    </View>
                )
                }
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    itemContainer: {
        marginBottom: 10,
    },
    categoryContainer: {
        padding: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    },
    categoryImage: {
        width: 100,
        height: 100,
        objectFit: 'contain',
    },
    categoryContainerName: {
        fontSize: 13,
        marginTop: 5,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.primary_shades_bg_1
    }
});

export default ValueTokenDenomination;
