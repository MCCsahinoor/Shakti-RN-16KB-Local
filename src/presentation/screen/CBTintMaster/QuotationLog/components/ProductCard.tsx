import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors, Fonts, FontSize } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { IGroupedQuotation } from '../../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLogDetailsService.entities';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
interface ProductCardProps {
    product: IGroupedQuotation;
    onDelete: (id: string) => void;
    onQuantityChange: (id: string, newQuantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete, onQuantityChange }) => {



    const handleQuantityChange = (increment: boolean) => {
        const newQuantity = increment ? product.quantity + 1 : Math.max(1, product.quantity - 1);
        onQuantityChange(product.uniqueId, newQuantity);
    };

    return (
        <>
            {product && (
                <View style={styles.card}>
                    <View style={styles.imageContainer}>
                        <View style={{ ...styles.productImage, backgroundColor: 'rgb(' + product.shadeData.RGB + ')' }}></View>
                    </View>
                    <View style={styles.detailsContainer}>
                        <View>
                            <Text style={styles.productName}>{product.grpName}</Text>
                            <Text style={styles.category}>{product.shadeData.scb_clr_name} - {product.shadeData.scb_clr_code}</Text>
                        </View>
                        <Text style={styles.price}>{product.quantity} X {product.finalPrice}</Text>
                    </View>
                    <View style={styles.controlsContainer}>
                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => onDelete(product.uniqueId)}
                        >
                            <Ionicons name="trash-sharp" size={19} color={Colors.color_red} />
                        </TouchableOpacity>
                        <View style={styles.quantityContainer}>
                            <TouchableOpacity style={{ ...styles.quantityButton, marginLeft: -2, ...styles.quantityButtonRed }} onPress={() => handleQuantityChange(false)} >
                                <Text style={{ ...styles.quantityButtonText, color: Colors.color_red + 80 }}>-</Text>
                            </TouchableOpacity>

                            <View style={styles.quantityDisplay}>
                                <Text style={styles.quantityText}>{product.quantity}</Text>
                            </View>

                            <TouchableOpacity style={{ ...styles.quantityButton, marginRight: -2, ...styles.quantityButtonGreen }} onPress={() => handleQuantityChange(true)} >
                                <Text style={{ ...styles.quantityButtonText, color: Colors.color_switch_thumbF + 80 }}>+</Text>
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.totalprice}>₹ {product.netTotal > 0 ? formatIndianCurrency(product.netTotal) : formatIndianCurrency(product.finalPrice)}</Text>
                    </View>
                </View>
            )}
        </>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        padding: 10,
        marginVertical: 8,
        marginHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: Colors.dark_black,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 2
    },
    imageContainer: {
        width: 44,
        height: 44,
        borderRadius: 100,
        backgroundColor: Colors.color_light_gray,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    productImage: {
        width: 35,
        height: 35,
        borderRadius: 100,
    },
    detailsContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    productName: {
        fontSize: 13,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        lineHeight: 18,
    },
    category: {
        fontSize: 11,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.lightGreyText,
        marginBottom: 4,
    },
    price: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    totalprice: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        marginRight: 5,
        marginTop: 10
    },
    controlsContainer: {
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    deleteButton: {
        padding: 4,
    },
    deleteIcon: {
        fontSize: 20,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.color_light_gray,
        borderRadius: 100,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginTop: 10,
    },
    quantityButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.full_white,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.dark_black,
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    quantityButtonText: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
        lineHeight: 18,
    },
    quantityDisplay: {
        minWidth: 30,
        alignItems: 'center',
        marginHorizontal: 8,
    },
    quantityText: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    quantityButtonGreen: {
        backgroundColor: '#ADEBB3',
        color: Colors.color_switch_thumbF,
        borderWidth: 1,
        borderColor: Colors.color_switch_thumbF + 80,
    },
    quantityButtonRed: {
        backgroundColor: '#FFB3B3',
        color: Colors.full_white,
        borderWidth: 1,
        borderColor: Colors.color_red + 80,
    }
});

export default ProductCard; 