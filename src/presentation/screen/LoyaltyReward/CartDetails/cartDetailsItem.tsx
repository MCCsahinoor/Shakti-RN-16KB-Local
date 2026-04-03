import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
} from 'react-native';
import { Colors, Fonts, FontSize } from '../../../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { CartItem as ReduxCartItem } from '../../../store/reducers/cartSlice';

interface CartDetailsItemProps {
    item: ReduxCartItem;
    onRemove: (itemId: string | number) => void;
}

const CartDetailsItem: React.FC<CartDetailsItemProps> = ({
    item,
    onRemove,
}) => {
    return (
        <View style={styles.cartItemCard}>
            <View style={styles.cartItemHeader}>
                <View style={styles.itemIconContainer}>
                    {item.ImgThumbnail ? (
                        <Image
                            source={{
                                uri: item.ImgThumbnail
                            }}
                            style={styles.itemIconImage}
                            resizeMode="cover"
                        />
                    ) : (
                        <View style={[styles.itemIcon, { backgroundColor: Colors.primary_shades_bg_5 + '15' }]}>
                            <FontAwesome
                                name="gift"
                                size={24}
                                color={Colors.primary_shades_bg_5}
                            />
                        </View>
                    )}
                </View>
                <View style={styles.itemInfo}>
                    <View style={styles.productNameRow}>
                        <Text style={styles.itemName} numberOfLines={1} ellipsizeMode="tail">
                            {item.ProductName}
                        </Text>
                        <TouchableOpacity
                            onPress={() => onRemove(item.id)}
                            style={styles.removeButton}>
                            <FontAwesome
                                name="trash"
                                size={14}
                                color={Colors.color_red}
                            />
                        </TouchableOpacity>
                    </View>
                    {item.ProductShortDesc && (
                        <Text style={styles.itemDescription}>
                            {item.ProductShortDesc}
                        </Text>
                    )}
                </View>
            </View>
            <View style={styles.cartItemBottomSection}>
                <View style={styles.amountQtyRow}>
                    <View style={styles.amountContainer}>
                        <Text style={styles.amountLabel}>Product Price: </Text>
                        <Text style={styles.amountValue}>
                            {item.PriceCurrencySymbol || '₹'}{item.price.toLocaleString()}
                        </Text>
                    </View>
                    <View style={styles.quantityControlsContainer}>
                        <Text style={styles.quantityLabel}>Qty: </Text>
                        <Text style={styles.quantityValue}>
                            {item.quantity.toLocaleString()}
                        </Text>
                    </View>
                </View>
                <View style={styles.totalPriceBottomRight}>
                    <Text style={styles.totalPriceLabel}>Total: </Text>
                    <Text style={styles.totalPriceValue}>
                        {item.PriceCurrencySymbol || '₹'}{item.totalPrice.toLocaleString()}
                    </Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cartItemCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        position: 'relative',
    },
    cartItemHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    itemIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 8,
        overflow: 'hidden',
        marginRight: 12,
        backgroundColor: Colors.primary_tints_bg_10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemIconImage: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
    },
    itemIcon: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemInfo: {
        flex: 1,
    },
    productNameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    itemName: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        flex: 1,
        marginRight: 8,
    },
    itemDescription: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.lightGreyText
    },
    cartItemBottomSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    totalPriceBottomRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    totalPriceLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    totalPriceValue: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
    },
    removeButton: {
        padding: 2,
        marginLeft: 4,
    },
    amountQtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityControlsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginLeft: 16,
    },
    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    amountLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    amountValue: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
    },
    quantityLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    quantityValue: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
    },
});

export default CartDetailsItem;
