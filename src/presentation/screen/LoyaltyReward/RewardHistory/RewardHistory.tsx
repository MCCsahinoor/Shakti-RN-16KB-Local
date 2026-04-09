import React, { useCallback, useState } from 'react';
import {
    View,
    StyleSheet,
} from 'react-native';
import { Colors, Fonts, FontSize } from '../../../theme/theme';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { toggleFilter } from '../../../store/reducers/filterSlice';
import CustomFilters from '../../../components/CustomFilters';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../store';
import CustomShimmerEffect from '../../../components/CustomShimmerEffect';
import CustomFlatList from '../../../components/CustomFlatList';
import { useSearchAndLoadMore } from '../../../hooks/useSearchAndLoadMore';
import RewardHistoryCardShimmer from '../Components/RewardHistoryCardShimmer';
import RewardHistoryCardItem from './RewardHistoryCardItem';
import { GetOrderDetailsUseCase } from '../../../../domain/useCases/LoyaltyReward/GetGiftcardOrderDetailsUseCase';
import { LoyaltyRewardRepository } from '../../../../infrastructure/repositories/LoyaltyReward/LoyaltyRewardRepository';
import { useFocusEffect } from '@react-navigation/native';
import { OrderDtlsItem } from '../../../../domain/entities/LoyaltyReward/OrderDtls.entities';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import { ShareOrderDtlsUseCase } from '../../../../domain/useCases/LoyaltyReward/CartOrderDtlsShareUseCase';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

interface RewardHistoryProps {
    navigation: any;
    route?: any;
}

const RewardHistory = ({
    navigation,
}: RewardHistoryProps) => {
    const { isOpen } = useSelector((state: RootState) => state.filter);
    const dispatch = useDispatch<AppDispatch>();
    const [rewardHistoryList, setRewardHistoryList] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isApiCall, setIsApiCall] = useState(false);
    const loyaltyRewardRepository = new LoyaltyRewardRepository();
    const getOrderDetailsUseCase = new GetOrderDetailsUseCase(loyaltyRewardRepository);
    const shareOrderDtlsUseCase = new ShareOrderDtlsUseCase(loyaltyRewardRepository);
    const { searchQuery, setSearchQuery, loadMoreData, hasMore, loadMore, resetLoadMore } = useSearchAndLoadMore(
        rewardHistoryList,
        ['product_name', 'order_status', 'order_refno'],
        {
            itemsPerPage: 18,
            onlyLoadMore: false,
        },
    );

    useFocusEffect(
        useCallback(() => {
            handleSearch('')
            setSearchQuery('')
            getOrderDetails();
            return () => {
                setIsApiCall(false);
                setRewardHistoryList([]);
            };
        }, []),
    );

    const handleSearch = (value: string) => {
        setSearchQuery(value);
        resetLoadMore();
    };

    const handleShareOrderDetails = (item: any) => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Share Order Details',
                subHeaderText: `Are you sure to share the details to  ${item.AddressEmail}?`,
                confirmActionButtonText: 'YES',
                skipButtonText: 'NO',
                allowSkip: true,
                iconName: 'question',
                onConfirm: () => {
                    ShareOrderDetails();
                },
                onSkip: () => dispatch(hideAlert()),
            }) as any,
        );
    };

    const getOrderDetails = async () => {
        try {
            setIsLoading(true);
            setIsApiCall(true);
            const response = await getOrderDetailsUseCase.execute();
            if (response.OrderDetails.length > 0) {
                setRewardHistoryList(response.OrderDetails);
            } else {
                setRewardHistoryList([]);
                setIsApiCall(false);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };

    const ShareOrderDetails = async () => {
        try {
            setIsLoading(true);
            setIsApiCall(true);
            const response = await shareOrderDtlsUseCase.execute();
            if (response.ValidUserYN === 'Y' && response.NoOfRecord > 0) {
                dispatch(hideAlert());
                CommonToastModel('success', response.Msg, 3000);
                getOrderDetails()
            } else {
                CommonToastModel('error', response.Msg, 5000);
            }
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
            setIsApiCall(false);
        }
    };

    return (
        <View style={styles.mainContainer}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={'Reward History'}
                borderRadius={10}
            />
            <CustomFilters
                showLocalSearch={true}
                showOnlyLocalSearch={true}
                disableLocalSearch={rewardHistoryList.length === 0}
                onSearch={handleSearch}
                isOpen={isOpen}
                onToggle={() => dispatch(toggleFilter())}
                title="Search Reward history"
                searchPlaceholder="Search here..."
                searchValue={searchQuery}
            />
            {isLoading ? (
                <View style={styles.shimmerWrapper}>
                    <CustomShimmerEffect
                        count={9}
                        customComponent={<RewardHistoryCardShimmer />}
                        height={80}
                        width="100%"
                        borderRadius={8}
                    />
                </View>
            ) : (
                <CustomFlatList
                    data={loadMoreData}
                    renderItem={({ item }: { item: any }) => (
                        <RewardHistoryCardItem
                            item={item as any}
                            onPress={false}
                            onShare={(selectedItem) => handleShareOrderDetails(selectedItem)}
                        />
                    )}
                    keyExtractor={(_item: OrderDtlsItem, index: number) => index.toString()}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    isApiCall={isApiCall}
                    showShimmer={true}
                    shimmerComponent={<RewardHistoryCardShimmer />}
                    shimmerHeight={80}
                    shimmerWidth="100%"
                    shimmerBorderRadius={8}
                    shimmerCount={1}
                    onEndReached={loadMore}
                    onEndReachedThreshold={0.5}
                    hasMore={hasMore}
                />
            )}
        </View>
    );

};



const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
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
        fontSize: FontSize.headerFontsSize,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.textColor,
        marginTop: 20,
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
        // paddingBottom: Platform.OS === 'ios' ? 34 : 20,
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
        paddingHorizontal: 16,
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
    shimmerWrapper: {
        marginHorizontal: 14,
        marginTop: 10,
    },
    listContainer: {
        padding: 10,
    },
});

export default RewardHistory;

