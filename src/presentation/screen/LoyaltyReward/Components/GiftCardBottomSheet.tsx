import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    TextInput,
} from 'react-native';
import { Colors, Fonts, FontSize, ShimmerColors } from '../../../theme/theme';
import Feather from 'react-native-vector-icons/Feather';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { GiftCardProductDtlsItem } from '../../../../domain/entities/LoyaltyReward/ProductDtlsResponse.entities';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { authStyles } from '../../Auth/auth.css';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface GiftCardDetailsBottomSheetProps {
    productDtls: GiftCardProductDtlsItem[];
    isApiCallingDetails: boolean;
    totalAvailablePoints: number;
    enteredPrice: string;
    selectedDenomination: string;
    quantity: number;
    priceError?: string;
    onClose: () => void;
    onDenominationSelect: (denomination: string) => void;
    onIncrement: () => void;
    onDecrement: () => void;
    onAddToCart: () => void;
    onPriceChange: (text: string) => void;
}

const GiftCardDetailsBottomSheet: React.FC<GiftCardDetailsBottomSheetProps> = ({
    productDtls,
    isApiCallingDetails,
    totalAvailablePoints,
    enteredPrice,
    selectedDenomination,
    quantity,
    priceError,
    onClose,
    onDenominationSelect,
    onIncrement,
    onDecrement,
    onAddToCart,
    onPriceChange,
}) => {
    if (productDtls.length === 0 || isApiCallingDetails) {
        return (
            <View style={styles.bottomSheetContainer}>
                {isApiCallingDetails ? (
                    <View style={styles.bottomSheetContent}>
                        {/* Header Shimmer */}
                        <View style={styles.bottomSheetTitleBar}>
                            <ShimmerPlaceholder
                                style={styles.titleShimmer}
                                shimmerColors={ShimmerColors}
                            />
                            <ShimmerPlaceholder
                                style={styles.badgeShimmer}
                                shimmerColors={ShimmerColors}
                            />
                        </View>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Product Name Row Shimmer */}
                            <View style={styles.productNameRow}>
                                <ShimmerPlaceholder
                                    style={styles.productImageShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                                <View style={styles.productNameContainer}>
                                    <ShimmerPlaceholder
                                        style={styles.productNameShimmer1}
                                        shimmerColors={ShimmerColors}
                                    />
                                    <ShimmerPlaceholder
                                        style={styles.productNameShimmer2}
                                        shimmerColors={ShimmerColors}
                                    />
                                </View>
                            </View>

                            {/* Description Shimmer */}
                            <ShimmerPlaceholder
                                style={styles.descriptionShimmer1}
                                shimmerColors={ShimmerColors}
                            />
                            <ShimmerPlaceholder
                                style={styles.descriptionShimmer2}
                                shimmerColors={ShimmerColors}
                            />
                            <ShimmerPlaceholder
                                style={styles.descriptionShimmer3}
                                shimmerColors={ShimmerColors}
                            />

                            {/* Price Range Shimmer */}
                            <View style={styles.priceRangeContainer}>
                                <View style={styles.priceRangeRow}>
                                    <ShimmerPlaceholder
                                        style={styles.priceRangeLabelShimmer}
                                        shimmerColors={ShimmerColors}
                                    />
                                    <ShimmerPlaceholder
                                        style={styles.priceRangeValueShimmer}
                                        shimmerColors={ShimmerColors}
                                    />
                                </View>
                                <ShimmerPlaceholder
                                    style={styles.priceInputShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                            </View>

                            {/* Denominations Shimmer */}
                            <View style={styles.priceDenominationsContainer}>
                                <ShimmerPlaceholder
                                    style={styles.priceDenominationsLabelShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                                <ScrollView
                                    horizontal
                                    style={styles.priceDenominationsScrollView}
                                    contentContainerStyle={styles.priceDenominationsList}
                                    showsHorizontalScrollIndicator={false}
                                    nestedScrollEnabled={true}>
                                    {[1, 2, 3, 4, 5].map((_, index) => (
                                        <ShimmerPlaceholder
                                            key={index}
                                            style={styles.denominationBadgeShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                    ))}
                                </ScrollView>
                            </View>

                            <View style={styles.platformDetailCard}>
                                <View style={styles.pointsAndQuantityRow}>
                                    <View style={styles.totalPriceContainer}>
                                        <ShimmerPlaceholder
                                            style={styles.totalPriceLabelShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                        <ShimmerPlaceholder
                                            style={styles.totalPriceValueShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                    </View>
                                    <View style={styles.quantityControlsInline}>
                                        <ShimmerPlaceholder
                                            style={styles.quantityButtonShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                        <ShimmerPlaceholder
                                            style={styles.quantityValueShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                        <ShimmerPlaceholder
                                            style={styles.quantityButtonShimmer}
                                            shimmerColors={ShimmerColors}
                                        />
                                    </View>
                                </View>
                            </View>
                        </ScrollView>
                        <View style={styles.bottomSheetButtons}>
                            <View style={styles.buttonContainer}>
                                <ShimmerPlaceholder
                                    style={styles.buttonShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                            </View>
                            <View style={styles.buttonContainer}>
                                <ShimmerPlaceholder
                                    style={styles.buttonShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                            </View>
                        </View>
                    </View>
                ) : null}
            </View>
        );
    }

    return (
        <View style={styles.bottomSheetContainer}>
            <View style={styles.bottomSheetContent}>
                <View style={styles.bottomSheetTitleBar}>
                    <Text style={styles.bottomSheetTitle}>Available Reward Balance</Text>
                    <View style={styles.totalPointsBadge}>
                        <Ionicons
                            name={'wallet-outline'}
                            size={20}
                            color={Colors.primary_shades_bg_5}
                        />
                        <Text style={styles.totalPointsBadgeText}>{totalAvailablePoints}</Text>
                    </View>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.productNameRow}>
                        {productDtls[0].ImgSmall && (
                            <View style={styles.productImageIconContainer}>
                                <Image
                                    source={{ uri: productDtls[0].ImgSmall }}
                                    style={styles.productImageIcon}
                                    resizeMode="cover"
                                />
                            </View>
                        )}
                        <View style={styles.productNameContainer}>
                            <Text style={styles.productDetailName}>
                                {productDtls[0].ProductName}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.descriptionText}>
                        {productDtls[0].ProductShortDesc || productDtls[0].ProductFullDesc}
                    </Text>

                    {productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin && productDtls[0].PriceMax && (
                        <View style={styles.priceRangeContainer}>
                            <View style={styles.priceRangeRow}>
                                <Text style={styles.priceRangeLabel}>Price Range:</Text>
                                <Text style={styles.priceRangeValue}>
                                    {productDtls[0].PriceCurrencySymbol} {productDtls[0].PriceMin.toLocaleString()} - {productDtls[0].PriceCurrencySymbol} {productDtls[0].PriceMax.toLocaleString()}
                                </Text>
                            </View>
                            <View
                                style={[
                                    authStyles.inputWrapper,
                                ]}>
                                <Text style={styles.rupeeSymbol}>
                                    {productDtls[0].PriceCurrencySymbol || '₹'}
                                </Text>
                                <TextInput
                                    style={authStyles.textInput}
                                    placeholder="Enter Price"
                                    value={enteredPrice}
                                    placeholderTextColor={Colors.color_gray}
                                    onChangeText={onPriceChange}
                                    keyboardType="numeric"
                                />
                            </View>
                            {priceError && (
                                <Text style={styles.priceErrorText}>{priceError}</Text>
                            )}
                        </View>
                    )}

                    {productDtls[0].PriceDenominations && (
                        <View style={styles.priceDenominationsContainer}>
                            <Text style={styles.priceDenominationsLabel}>Available Denominations:</Text>
                            <ScrollView
                                horizontal
                                style={styles.priceDenominationsScrollView}
                                contentContainerStyle={styles.priceDenominationsList}
                                showsHorizontalScrollIndicator={false}
                                nestedScrollEnabled={true}>
                                {productDtls[0].PriceDenominations.split('|').map((denomination, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.priceDenominationBadge,
                                            selectedDenomination === denomination && styles.priceDenominationBadgeSelected
                                        ]}
                                        onPress={() => onDenominationSelect(denomination)}>
                                        <Text style={[
                                            styles.priceDenominationText,
                                            selectedDenomination === denomination && styles.priceDenominationTextSelected
                                        ]}>
                                            {productDtls[0].PriceCurrencySymbol} {denomination}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>
                    )}

                    <View style={styles.platformDetailCard}>
                        <View style={styles.pointsAndQuantityRow}>
                            <View style={styles.totalPriceContainer}>
                                <Text style={styles.totalPriceLabel}>Total Price:</Text>
                                <Text style={styles.totalPriceValue}>
                                    {productDtls[0].PriceCurrencySymbol || '₹'} {(enteredPrice && !isNaN(parseFloat(enteredPrice))) ? (parseFloat(enteredPrice) * quantity).toLocaleString('en-IN', { maximumFractionDigits: 2 }) : '0'}
                                </Text>
                            </View>

                            <View style={styles.quantityControlsInline}>
                                <TouchableOpacity
                                    style={{
                                        ...styles.quantityCircleButton,
                                        backgroundColor: (!enteredPrice ||
                                            (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                            (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) &&
                                                (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints))
                                            ? Colors.color_gray + 10
                                            : Colors.primary_shades_bg_5 + 20,
                                        borderColor: (!enteredPrice ||
                                            (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                            (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) &&
                                                (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints))
                                            ? Colors.color_gray + 50
                                            : Colors.primary_shades_bg_5 + 50
                                    }}
                                    onPress={onDecrement}
                                    disabled={quantity <= 0 || !enteredPrice}>
                                    <Feather
                                        name="minus"
                                        size={16}
                                        color={(quantity <= 0 || !enteredPrice) ? Colors.color_gray : Colors.primary_shades_bg_5}
                                    />
                                </TouchableOpacity>
                                <View style={styles.quantityValueBox}>
                                    <Text style={styles.quantityValueText}>{quantity}</Text>
                                </View>
                                <TouchableOpacity
                                    style={{
                                        ...styles.quantityCircleButton,
                                        backgroundColor: (!enteredPrice ||
                                            (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                            (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) &&
                                                (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints))
                                            ? Colors.color_gray + 10
                                            : Colors.primary_shades_bg_5 + 20,
                                        borderColor: (!enteredPrice ||
                                            (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                            (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) &&
                                                (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints))
                                            ? Colors.color_gray + 50
                                            : Colors.primary_shades_bg_5 + 50
                                    }}
                                    onPress={onIncrement}
                                    disabled={
                                        !enteredPrice ||
                                        (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                        (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) && (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints)
                                    }>
                                    <Feather
                                        name="plus"
                                        size={16}
                                        color={
                                            (!enteredPrice ||
                                                (productDtls[0].PriceType?.toUpperCase() === 'RANGE' && productDtls[0].PriceMin !== undefined && (!isNaN(parseFloat(enteredPrice)) && parseFloat(enteredPrice) < productDtls[0].PriceMin)) ||
                                                (enteredPrice !== '' && !isNaN(parseFloat(enteredPrice)) &&
                                                    (parseFloat(enteredPrice) * (quantity + 1)) > totalAvailablePoints))
                                                ? Colors.color_gray
                                                : Colors.primary_shades_bg_5
                                        }
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={styles.bottomSheetButtons}>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title={'Cancel'}
                            onPress={onClose}
                            type={'Stroked'}
                            key={'cancel'}
                            paddingVertical={10}
                            paddingHorizontal={5}
                            fontSize={13}
                            disabled={false}
                            bgColor={Colors.primary_shades_bg_2}
                            isAPICall={false}
                            radius={8}
                        />
                    </View>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title={'Add to Cart'}
                            onPress={onAddToCart}
                            type={'Flat'}
                            key={'submit'}
                            paddingVertical={10}
                            paddingHorizontal={5}
                            fontSize={13}
                            disabled={!!priceError || quantity <= 0 || !enteredPrice || isNaN(parseFloat(enteredPrice))}
                            bgColor={Colors.primary_shades_bg_2}
                            isAPICall={false}
                            radius={8}
                        />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    bottomSheetContainer: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    bottomSheetContent: {
        paddingHorizontal: 15,
        paddingBottom: 0,
    },
    bottomSheetTitleBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray,
        marginBottom: 12,
    },
    bottomSheetTitle: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        flex: 1,
    },
    pointsHeaderBadge: {
        backgroundColor: Colors.primary_shades_bg_5,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 14,
    },
    pointsHeaderValue: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.full_white,
    },
    descriptionText: {
        fontSize: FontSize.smallFontsSize - 2,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.lightGreyText,
        marginBottom: 10,
        lineHeight: 16,
        textAlign: 'justify',
    },
    platformDetailCard: {
        borderWidth: 0,
        borderColor: Colors.color_light_gray,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        marginTop: 10,
    },
    pointsAndQuantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    totalPriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    totalPriceLabel: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
        lineHeight: 18,
    },
    totalPriceValue: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
        lineHeight: 24,
    },
    quantityControlsInline: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    quantityCircleButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: Colors.primary_tints_bg_10,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '30',
    },
    quantityValueBox: {
        backgroundColor: Colors.full_white,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 5,
        minWidth: 50,
        alignItems: 'center',
        height: 30,
    },
    quantityValueText: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
        lineHeight: 22,
    },
    productNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
    },
    productImageIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.primary_tints_bg_10,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: Colors.primary_shades_bg_5 + '20',
    },
    productImageIcon: {
        width: '100%',
        height: '100%',
    },
    productNameContainer: {
        flex: 1,
    },
    productDetailName: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_6,
        marginBottom: 0,
    },
    priceRangeContainer: {
        flexDirection: 'column',
        marginBottom: 12,
        gap: 10,
    },
    priceRangeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    priceRangeLabel: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    priceRangeValue: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_5,
    },
    priceInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.full_white,
        borderWidth: 1,
        borderColor: Colors.color_light_gray,
        borderRadius: 4,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    priceInputContainerError: {
        borderColor: Colors.RedColor,
    },
    rupeeSymbol: {
        fontSize: FontSize.smallFontsSize + 5,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
        marginRight: 4,
        lineHeight: 20,
    },
    priceInput: {
        flex: 1,
        height: 30,
    },
    priceErrorText: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.RedColor,
        marginTop: -8,
        marginLeft: 4,
    },
    priceDenominationsContainer: {
        marginBottom: 12,
    },
    priceDenominationsLabel: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
        marginTop: 8,
    },
    priceDenominationsScrollView: {
        marginVertical: 0,
    },
    priceDenominationsList: {
        flexDirection: 'row',
        gap: 8,
        paddingRight: 4,
    },
    priceDenominationBadge: {
        backgroundColor: Colors.primary_tints_bg_10,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '30',
    },
    priceDenominationBadgeSelected: {
        backgroundColor: Colors.primary_shades_bg_5,
        borderColor: Colors.primary_shades_bg_5,
    },
    priceDenominationText: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.primary_shades_bg_5,
        lineHeight: 20,
    },
    priceDenominationTextSelected: {
        color: Colors.full_white,
    },
    loadingContainer: {
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.color_gray,
    },
    bottomSheetButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
        marginTop: 20
    },
    buttonContainer: {
        flex: 1,
    },
    // Shimmer Styles
    titleShimmer: {
        width: 150,
        height: 16,
        borderRadius: 4,
    },
    badgeShimmer: {
        width: 60,
        height: 24,
        borderRadius: 14,
    },
    productImageShimmer: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    productNameShimmer1: {
        width: '80%',
        height: 18,
        borderRadius: 4,
        marginBottom: 6,
    },
    productNameShimmer2: {
        width: '60%',
        height: 18,
        borderRadius: 4,
    },
    descriptionShimmer1: {
        width: '100%',
        height: 12,
        borderRadius: 4,
        marginBottom: 6,
    },
    descriptionShimmer2: {
        width: '90%',
        height: 12,
        borderRadius: 4,
        marginBottom: 6,
    },
    descriptionShimmer3: {
        width: '75%',
        height: 12,
        borderRadius: 4,
        marginBottom: 10,
    },
    priceRangeLabelShimmer: {
        width: 80,
        height: 14,
        borderRadius: 4,
    },
    priceRangeValueShimmer: {
        width: 120,
        height: 14,
        borderRadius: 4,
        marginLeft: 6,
    },
    priceInputShimmer: {
        width: '100%',
        height: 40,
        borderRadius: 4,
    },
    priceDenominationsLabelShimmer: {
        width: 160,
        height: 14,
        borderRadius: 4,
        marginBottom: 8,
    },
    denominationBadgeShimmer: {
        width: 70,
        height: 32,
        borderRadius: 8,
        marginRight: 8,
    },
    totalPriceLabelShimmer: {
        width: 70,
        height: 14,
        borderRadius: 4,
        marginRight: 6,
    },
    totalPriceValueShimmer: {
        width: 80,
        height: 18,
        borderRadius: 4,
    },
    quantityButtonShimmer: {
        width: 30,
        height: 30,
        borderRadius: 15,
    },
    quantityValueShimmer: {
        width: 40,
        height: 28,
        borderRadius: 5,
        marginHorizontal: 6,
    },
    buttonShimmer: {
        width: '100%',
        height: 40,
        borderRadius: 8,
    },

    totalPointsBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary_tints_bg_10,
        paddingHorizontal: 15,
        paddingVertical: 3,
        borderRadius: 100,
        gap: 5,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '20',
    },
    totalPointsBadgeText: {
        fontSize: 15,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
        lineHeight: 18,
    },
});

export default GiftCardDetailsBottomSheet;

