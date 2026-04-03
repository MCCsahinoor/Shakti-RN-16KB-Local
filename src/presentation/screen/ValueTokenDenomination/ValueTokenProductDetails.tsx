import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView, Image } from 'react-native';
import { ValueTokenProductsDetailsEntities } from '../../../domain/entities/ValueToken/ValueTokenDenomination/ValueTokenProductsDetails.entities';
import CustomInnerPageHeader from '../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../theme/theme';
import CustomCards from '../../components/CustomCards';

interface ValueTokenProductDetailsProps {
    route: {
        params: {
            productData: ValueTokenProductsDetailsEntities[];
            categoryImage: string;
            categoryName: string;
        };
    };
    navigation: any;
}

// Custom Image component with error handling
const ImageWithFallback: React.FC<{ source: { uri: string }, style: any, productName: string }> = ({ source, style, productName }) => {
    const [hasError, setHasError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    if (hasError) {
        return (
            <View style={[style, { justifyContent: 'center', alignItems: 'center' }]}>
                <Image source={require('../../assets/images/no-img.jpeg')} style={{ height: 80, width: 80, resizeMode: 'cover' }} />
            </View>
        );
    }

    return (
        <Image
            source={source}
            style={style}
            onError={() => setHasError(true)}
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
        />
    );
};

const ValueTokenProductDetails: React.FC<ValueTokenProductDetailsProps> = ({ route, navigation }) => {
    const { productData, categoryImage, categoryName } = route.params;

    return (
        <>
            <CustomInnerPageHeader navigation={navigation} headerTitle={'Product Details'} />
            <ScrollView style={{ flex: 1, backgroundColor: Colors.pageBackground, padding: 10 }}>
                {productData && productData.length > 0 && productData.map((item, index) => (
                    <View key={item.ProductName + index} style={{ marginBottom: 10 }}>
                        <CustomCards>
                            <View style={{ padding: 10, flexDirection: 'row', alignItems: 'center' }}>
                                <ImageWithFallback
                                    source={{ uri: item.ProductImage }}
                                    style={styles.categoryImage}
                                    productName={item.ProductName}
                                />
                                <View style={{ marginLeft: 15 }}>
                                    <Text style={{ ...styles.productName }}>{item.ProductName}</Text>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', marginTop: 10 }}>
                                        {item.ProductPackData && item.ProductPackData.length > 0 && item.ProductPackData.map((pack, index) => (
                                            <View style={{ ...styles.productPrice }} key={pack.PackId + index}>
                                                <Text style={{ ...styles.packName }}>{pack.PackName}</Text>
                                                <View style={{ ...styles.denominationContainer }}>
                                                    <Text style={{ ...styles.denomination }}>₹ {pack.Denomination}</Text>
                                                </View>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            </View>
                        </CustomCards>
                    </View>
                ))}
            </ScrollView>
        </>
    )
}

export default ValueTokenProductDetails;

const styles = StyleSheet.create({
    categoryImage: {
        width: 80,
        height: 80,
        objectFit: 'contain',
    },
    productName: {
        fontSize: 16,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.primary_shades_bg_4,
    },
    packName: {
        fontSize: 10,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.primary_shades_bg_5,
        padding: 5,
        lineHeight: 10,
    },
    denomination: {
        fontSize: 10,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.full_white,
        textAlign: 'center',
        lineHeight: 10,
    },
    productPrice: {
        flexDirection: 'column',
        alignItems: 'center',
        borderWidth: 1,
        lineHeight: 10,
        borderColor: Colors.primary_shades_bg_1,
        borderRadius: 6,
        marginRight: 10,
    },
    denominationContainer: {
        backgroundColor: Colors.primary_shades_bg_4,
        padding: 5,
        borderRadius: 5,
        width: '100%',
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0
    }
})