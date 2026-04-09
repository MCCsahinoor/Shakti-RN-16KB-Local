import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    Image,
    Modal,
    TextInput,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import {
    incrementCartItem,
    decrementCartItem,
    removeFromCart,
    clearCart,
    CartItem as ReduxCartItem,
} from '../../../store/reducers/cartSlice';
import { Colors, Fonts, FontSize } from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { CartOrderEntryUseCase } from '../../../../domain/useCases/LoyaltyReward/CartOrderEntryUseCase';
import { LoyaltyRewardRepository } from '../../../../infrastructure/repositories/LoyaltyReward/LoyaltyRewardRepository';
import { ISubmitOrderDetailsParams } from '../../../../domain/repositories/ILoyaltyRewardRepository';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import CartDetailsItem from './cartDetailsItem';
import { CartItemShimmer } from '../../SakshamCCDistributor/Components/SakshamInvoiceHistory/InvoiceHistoryDetailsShimmer';
import LottieView from 'lottie-react-native';
import { homeStyles } from '../../Home/HomeStyle/Home.Style';

interface CartDetailsProps {
    navigation: any;
    route?: any;
}

interface CartItem {
    id: string;
    name: string;
    icon: string;
    expiryDate: string;
    pointsPerUnit: number;
    quantity: number;
    category: string;
    brandColor: string;
}

const CartDetails = ({
    navigation,
    route,
}: CartDetailsProps) => {
    const dispatch = useDispatch<AppDispatch>();
    const reduxCartItems = useSelector((state: RootState) => state.cart.items);
    const totalAvailablePoints = 2500;
    const [isRedeemModalVisible, setIsRedeemModalVisible] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const loyaltyRewardRepository = new LoyaltyRewardRepository();
    const cartOrderEntryUseCase = new CartOrderEntryUseCase(loyaltyRewardRepository);
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [emailError, setEmailError] = useState('');
    const [phoneError, setPhoneError] = useState('');
    const [firstNameError, setFirstNameError] = useState('');
    const [lastNameError, setLastNameError] = useState('');

    // Convert Redux cart items to local CartItem format for display
    const cartItems: ReduxCartItem[] = reduxCartItems.map((item: ReduxCartItem) => ({

        id: item.id,
        ProductSku: item.ProductSku,
        ProductBrandName: item.ProductBrandName,
        ProductName: item.ProductName,
        ProductShortDesc: item.ProductShortDesc,
        ProductFullDesc: item.ProductFullDesc,
        ProductType: item.ProductType,
        PriceType: item.PriceType,
        PriceDenominations: item.PriceDenominations,
        PriceMin: item.PriceMin,
        PriceMax: item.PriceMax,
        PriceCurrencyCode: item.PriceCurrencyCode,
        PriceCurrencySymbol: item.PriceCurrencySymbol,
        PriceCurrencyNumericCode: item.PriceCurrencyNumericCode,
        ImgThumbnail: item.ImgThumbnail,
        ImgMobile: item.ImgMobile,
        ImgBase: item.ImgBase,
        ImgSmall: item.ImgSmall,
        quantity: item.quantity,
        price: item.price,
        totalPrice: item.totalPrice,
        availableAmtInCart: item.availableAmtInCart,
    }));


    const handleRemoveItem = (itemId: string | number) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Remove Cart Item',
                subHeaderText: 'Are you sure to remove this item from cart?',
                confirmActionButtonText: 'YES',
                skipButtonText: 'NO',
                allowSkip: true,
                iconName: 'question',
                onConfirm: () => {
                    dispatch(removeFromCart(itemId));
                },
                onSkip: () => dispatch(hideAlert()),
            }) as any,
        );
    };

    const handleProceedToRedeem = () => {
        if (cartItems.length === 0) {
            Alert.alert('Empty Cart', 'Please add items to cart before proceeding.');
            return;
        }
        setIsRedeemModalVisible(true);
    };


    const handleCloseRedeemModal = () => {
        setIsRedeemModalVisible(false);
        setEmail('');
        setPhoneNumber('');
        setEmailError('');
        setPhoneError('');
    };

    const handleSubmitRedeem = () => {
        if (firstName.trim() === '') {
            setFirstNameError('Please enter first name.');
            return;
        }
        else if (lastName.trim() === '') {
            setLastNameError('Please enter last name.');
            return;
        }
        else if (email.trim() === '') {
            setEmailError('Please enter email address.');
            return;
        }
        else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.trim())) {
                setEmailError('Please enter a valid email address.');
                return
            } else {
                setEmailError('');
            }
        }
        if (phoneNumber.trim() === '') {
            setPhoneError('Please enter phone number.');
            return
        } else if (phoneNumber.trim().length < 10) {
            setPhoneError('Please enter a valid phone number (minimum 10 digits).');
            return
        } else {
            setPhoneError('');
        }
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Submit Order',
                subHeaderText: 'Are you sure to placed this order?',
                confirmActionButtonText: 'YES',
                skipButtonText: 'NO',
                allowSkip: true,
                iconName: 'question',
                onConfirm: () => {
                    dispatch(hideAlert());
                    handleSubmitOrder();
                },
                onSkip: () => dispatch(hideAlert()),
            }) as any,
        );
    };

    const handleSubmitOrder = async () => {
        try {
            setIsSubmitting(true);
            const data: ISubmitOrderDetailsParams = {
                address: {
                    email: email || '',
                    firstname: firstName || '',
                    lastname: lastName || '',
                    telephone: phoneNumber || ''
                },
                products: cartItems.map((item: ReduxCartItem) => ({
                    currency: item.PriceCurrencyNumericCode,
                    price: Number(item.totalPrice),
                    qty: Number(item.quantity),
                    sku: item.ProductSku,
                    product_id: Number(item.id)
                }))
            };
            const res = await cartOrderEntryUseCase.execute(data);
            dispatch(hideAlert());
            setIsRedeemModalVisible(false);
            if (res.ValidUserYN === 'Y' && res.NoOfRecord > 0) {
                dispatch(clearCart());
                dispatch(
                    showAlertWithCallbacks({
                        isVisible: true,
                        headerText: 'SUCCESS',
                        subHeaderText: res.Msg,
                        confirmActionButtonText: 'OK',
                        skipButtonText: 'No',
                        allowSkip: false,
                        iconName: 'success',
                        onConfirm: () => {
                            dispatch(hideAlert());
                            navigation.navigate('DrawerStack', {
                                screen: COMMON_APP_ROUTE_NAME.RedeemReward,
                            });
                        },
                    }) as any,
                );
            } else {
                CommonToastModel('error', res.Msg, 5000);
            }
            setIsSubmitting(false);
        } catch (error) {
            console.log(error);
            dispatch(hideAlert());
            setIsRedeemModalVisible(false);
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <View style={styles.container}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Cart Details'}
                borderRadius={10}
            />
            {cartItems.length > 0 ? (
                <CustomFlatList
                    data={cartItems}
                    renderItem={({ item }: { item: any }) => (
                        <CartDetailsItem
                            item={item as any}
                            onRemove={handleRemoveItem}
                        />
                    )}
                    keyExtractor={(_item: any, index: number) => index.toString()}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    isApiCall={false}
                    showShimmer={true}
                    shimmerComponent={<CartItemShimmer />}
                    shimmerHeight={80}
                    shimmerWidth="100%"
                    shimmerBorderRadius={8}
                    shimmerCount={1}
                    onEndReached={() => { }}
                    onEndReachedThreshold={0.5}
                    hasMore={false}
                />
            ) : (
                <View style={styles.emptyCartContainer}>
                    <LottieView
                        autoPlay
                        loop
                        style={styles.emptyCartLottie}
                        source={require('../../../assets/lotty/Emptybox.json')}
                    />
                    <Text style={styles.emptyCartTitle}>No items in cart</Text>
                </View>
            )}
            {cartItems.length > 0 && (
                <CustomButton
                    title={"Proceed to Order"}
                    onPress={handleProceedToRedeem}
                    isAPICall={false}
                    disabled={false}
                    radius={0}
                    fontSize={14}
                    paddingVertical={12}
                    paddingHorizontal={24}
                    type="Flat"
                    bgColor={Colors.primary_shades_bg_4}
                    useGradient={true}
                    gradientColors={[Colors.GreenColor, Colors.color_dark_green]}
                    iconFamily="FontAwesome"
                    iconName="send-o"
                    iconPosition="left">
                </CustomButton>
            )}
            {isRedeemModalVisible && (
                <CustomBottomSheet
                    isVisible={isRedeemModalVisible}
                    onClose={handleCloseRedeemModal}
                    sheetTitle="Order Details"
                    hideCloseButton={true}>
                    <View style={styles.bottomSheetContent}>
                        <CustomInputField
                            label="First Name"
                            requiredStar={true}
                            placeholder="Enter your First Name"
                            value={firstName}
                            onChangeText={(text: string) => {
                                setFirstName(text);
                                if (text.trim() !== '') {
                                    setFirstNameError('');
                                }
                            }}
                            error={firstNameError}
                            keyboardType="default"
                            isCapitalize={false}
                            autoCorrect={false}
                            isFloatingLabel={false}
                        />
                        <CustomInputField
                            label="Last Name"
                            requiredStar={true}
                            placeholder="Enter your Last Name"
                            value={lastName}
                            onChangeText={(text: string) => {
                                setLastName(text);
                                if (text.trim() !== '') {
                                    setLastNameError('');
                                }
                            }}
                            error={lastNameError}
                            keyboardType="default"
                            isCapitalize={false}
                            autoCorrect={false}
                            isFloatingLabel={false}
                        />
                        <CustomInputField
                            label="Email Address"
                            requiredStar={true}
                            placeholder="Enter your email"
                            value={email}
                            onChangeText={(text: string) => {
                                setEmail(text);
                                if (text.trim() !== '') {
                                    setEmailError('');
                                }
                            }}
                            error={emailError}
                            keyboardType="email-address"
                            isCapitalize={false}
                            autoCorrect={false}
                            isFloatingLabel={false}
                        />
                        <CustomInputField
                            label="Phone Number"
                            requiredStar={true}
                            placeholder="Enter phone number"
                            value={phoneNumber}
                            onChangeText={(text: string) => {
                                setPhoneNumber(text);
                                if (text.trim() !== '') {
                                    setPhoneError('');
                                }
                            }}
                            error={phoneError}
                            keyboardType="phone-pad"
                            maxLength={10}
                            isFloatingLabel={false}
                        />
                        <View style={styles.bottomSheetButtons}>
                            <View style={styles.buttonContainer}>
                                <CustomButton
                                    title={'Cancel'}
                                    onPress={handleCloseRedeemModal}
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
                                    title={'Submit'}
                                    onPress={handleSubmitRedeem}
                                    type={'Flat'}
                                    key={'submit'}
                                    paddingVertical={10}
                                    paddingHorizontal={5}
                                    fontSize={13}
                                    disabled={false}
                                    bgColor={Colors.primary_shades_bg_2}
                                    isAPICall={false}
                                    radius={8}
                                />
                            </View>
                        </View>
                    </View>
                </CustomBottomSheet>
            )}
        </View>
    );

};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    bottomSpacing: {
        height: 20,
    },
    emptyCartContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 35,
    },
    emptyCartTitle: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        marginTop: -10,
    },
    emptyCartSubtitle: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.lightGreyText,
        marginTop: 8,
        textAlign: 'center',
    },
    shopNowButton: {
        marginTop: 24,
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    emptyCartLottie: {
        width: 150,
        height: 150,
    },
    shopNowGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 32,
        gap: 10,
    },
    shopNowText: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
    },
    // Summary Header
    summaryHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    summaryHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    summaryHeaderText: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    clearCartText: {
        fontSize: FontSize.smallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.color_red,
    },
    // Points Banner
    pointsBanner: {
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    pointsBannerGradient: {
        padding: 16,
    },
    pointsBannerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pointsBannerLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.lightGreyText,
        marginBottom: 4,
    },
    pointsBannerValue: {
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
    },
    pointsBannerValueRequired: {
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.color_red,
    },
    pointsBannerValueRemaining: {
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.GreenColor,
    },
    negativePoints: {
        color: Colors.color_red,
    },
    // Cart Item Card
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
    totalPriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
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
    divider: {
        height: 1,
        backgroundColor: Colors.color_light_gray,
        marginBottom: 12,
    },
    cartItemFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    pointsSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        flex: 1,
    },
    pointsPerUnitLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.primary_shades_bg_5,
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

    totalPointsBox: {
        backgroundColor: Colors.primary_shades_bg_5,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        alignItems: 'center',
    },
    totalPointsLabel: {
        fontSize: FontSize.extraSmallFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.full_white + 'CC',
        marginBottom: 2,
    },
    totalPointsValue: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.full_white,
    },
    // Bottom Section
    bottomSection: {
        backgroundColor: Colors.full_white,
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 16,
        borderTopWidth: 1,
        borderTopColor: Colors.color_light_gray + '50',
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 8,
    },
    totalContainer: {
        marginBottom: 12,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    totalLabel: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    totalValue: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    totalRowMain: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.color_light_gray,
    },
    totalLabelMain: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    totalValueMain: {
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsBold,
        color: Colors.primary_shades_bg_5,
    },
    redeemButton: {
        borderRadius: 10,
        overflow: 'hidden',
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    redeemGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 24,
        gap: 10,
    },
    redeemButtonText: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Colors.full_white,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 20,
        paddingBottom: Platform.OS === 'ios' ? 34 : 20,
        maxHeight: '70%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray,
    },
    modalTitle: {
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    modalCloseButton: {
        padding: 4,
    },
    modalBody: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 10,
    },
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
        marginBottom: 8,
    },
    inputField: {
        borderWidth: 1,
        borderColor: Colors.color_light_gray,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: FontSize.bodyFontsSize,
        fontFamily: Fonts.PoppinsRegular,
        color: Colors.textColor,
        backgroundColor: Colors.full_white,
    },
    modalFooter: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 20,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.color_light_gray,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        backgroundColor: Colors.color_light_gray,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButtonText: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
    },
    submitButton: {
        flex: 1,
        borderRadius: 8,
        overflow: 'hidden',
    },
    submitButtonGradient: {
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    submitButtonText: {
        fontSize: FontSize.captionFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
    },
    // Bottom Sheet Styles
    bottomSheetContent: {
        paddingHorizontal: 0,
        paddingBottom: 20,
    },
    inputSpacing: {
        height: 16,
    },
    bottomSheetButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
        gap: 12,
    },
    buttonContainer: {
        flex: 1,
    },
    listContainer: {
        padding: 10,
    },
});

export default CartDetails;

