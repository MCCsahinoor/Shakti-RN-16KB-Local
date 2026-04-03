import React, {useCallback, useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {AppDispatch, RootState} from '../../../store';
import {addToCart, CartItem} from '../../../store/reducers/cartSlice';
import {Colors, Fonts, FontSize} from '../../../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import {COMMON_APP_ROUTE_NAME} from '../../../routes/CommonAppRoutes';
import {useFocusEffect} from '@react-navigation/native';
import {GiftCardProductListItem} from '../../../../domain/entities/LoyaltyReward/ProductListResponse.entities';
import {GetProductListUseCase} from '../../../../domain/useCases/LoyaltyReward/GetProductListUseCases';
import {useSearchAndLoadMore} from '../../../hooks/useSearchAndLoadMore';
import {LoyaltyRewardRepository} from '../../../../infrastructure/repositories/LoyaltyReward/LoyaltyRewardRepository';
import {IGetProductDetailsParams} from '../../../../domain/repositories/ILoyaltyRewardRepository';
import {GetProductDtlsUseCase} from '../../../../domain/useCases/LoyaltyReward/GetProductDtlsUseCases';
import {GiftCardProductDtlsItem} from '../../../../domain/entities/LoyaltyReward/ProductDtlsResponse.entities';
import {GetAvailableAmtUseCase} from '../../../../domain/useCases/LoyaltyReward/GetAvailableAmtUseCases';
import {GiftCardAvailableAmt} from '../../../../domain/entities/LoyaltyReward/AvailableAmt.entities';
import RewardRedeemHeader from '../Components/RewardRedeemHeader';
import RewardCardShimmer from '../Components/RewardCardShimmer';
import NoDataFound from '../../../components/NoDataFound';
import GiftCardDetailsBottomSheet from '../Components/GiftCardBottomSheet';
import CustomCards from '../../../components/CustomCards';
import {CommonToastModel} from '../../../utils/ToastMessageModel';

interface RedeemRewardProps {
  navigation: any;
  route?: any;
}

const RedeemReward = ({navigation, route}: RedeemRewardProps) => {
  const [quantity, setQuantity] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [favoritedPlatforms, setFavoritedPlatforms] = useState<string[]>([]);
  const [productList, setProductList] = useState<GiftCardProductListItem[]>([]);
  const [productDtls, setProductDtls] = useState<GiftCardProductDtlsItem[]>([]);
  const [isApiCall, setIsApiCall] = useState(false);
  const [isApiCallingDetails, setIsApiCallingDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [originalAvailableAmt, setOriginalAvailableAmt] = useState<number>(0);
  const [enteredPrice, setEnteredPrice] = useState('');
  const [selectedDenomination, setSelectedDenomination] = useState<string>('');
  const [priceError, setPriceError] = useState<string>('');
  const scrollViewRef = useRef<ScrollView>(null);
  const dispatch = useDispatch<AppDispatch>();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const loyaltyRewardRepository = new LoyaltyRewardRepository();
  const getProductListUseCase = new GetProductListUseCase(
    loyaltyRewardRepository,
  );
  const getProductDtlsUseCase = new GetProductDtlsUseCase(
    loyaltyRewardRepository,
  );
  const getAvailableAmtUseCase = new GetAvailableAmtUseCase(
    loyaltyRewardRepository,
  );

  // Get unique categories from productList (using brand_name as category)
  const categories = [
    'All',
    ...Array.from(new Set(productList.map(p => p.BrandName).filter(Boolean))),
  ];

  const {resetLoadMore} = useSearchAndLoadMore(productList, [], {
    itemsPerPage: 5,
    initialPage: 1,
  });

  useFocusEffect(
    useCallback(() => {
      getProductListData();
      getAvailableAmtData();
      return () => {
        setIsApiCall(false);
        setProductList([]);
      };
    }, []),
  );

  const getProductListData = async () => {
    try {
      setIsLoading(true);
      setIsApiCall(true);
      const response = await getProductListUseCase.execute();
      if (response.ProductList.length > 0) {
        setProductList(response.ProductList);
      } else {
        setProductList([]);
      }
      resetLoadMore();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchProductDtlsDetails = async (productId: number) => {
    try {
      setIsApiCallingDetails(true);
      const params: IGetProductDetailsParams = {product_id: productId};
      const response = await getProductDtlsUseCase.execute(params);
      if (response.ProductDtls.length > 0) {
        setProductDtls(response.ProductDtls);
      } else {
        setProductDtls([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsApiCallingDetails(false);
    }
  };

  const getAvailableAmtData = async () => {
    try {
      const response = await getAvailableAmtUseCase.execute();
      if (response.AvailableAmt && response.AvailableAmt.length > 0) {
        setOriginalAvailableAmt(response.AvailableAmt[0].AvailableAmt);
      } else {
        setOriginalAvailableAmt(0);
      }
    } catch (error) {
      setOriginalAvailableAmt(0);
    }
  };

  // Filter products based on selected category (using brand_name as category)
  const filteredProducts =
    selectedCategory === 'All'
      ? productList
      : productList.filter(p => p.BrandName === selectedCategory);

  // Calculate total cart value from Redux cart items
  const totalCartValue = cartItems.reduce(
    (sum, item) => sum + (item.totalPrice || 0),
    0,
  );

  // Calculate available points: original API amount minus total cart value
  const totalAvailablePoints = originalAvailableAmt
    ? Math.max(0, originalAvailableAmt - totalCartValue)
    : 0;
  const pointsPerUnit = 0;

  const handleIncrement = () => {
    if (enteredPrice && !isNaN(parseFloat(enteredPrice))) {
      const pricePerUnit = parseFloat(enteredPrice);
      const nextQuantity = quantity + 1;
      const nextTotalPrice = pricePerUnit * nextQuantity;

      // Only increment if the total price doesn't exceed available points
      if (nextTotalPrice <= totalAvailablePoints) {
        setQuantity(nextQuantity);
      } else {
        console.log();

        CommonToastModel(
          'error',
          'You do not have enough balance to redeem this product',
          3000,
        );
      }
    }
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (
      !enteredPrice ||
      productDtls.length === 0 ||
      priceError ||
      quantity <= 0 ||
      isNaN(parseFloat(enteredPrice))
    ) {
      return;
    }

    const cartItem: CartItem = {
      id: productDtls[0].ProductId,
      ProductSku: productDtls[0].ProductSku,
      ProductBrandName: productDtls[0].ProductBrandName,
      ProductName: productDtls[0].ProductName,
      ProductShortDesc: productDtls[0].ProductShortDesc,
      ProductFullDesc: productDtls[0].ProductFullDesc,
      ProductType: productDtls[0].ProductType,
      PriceType: productDtls[0].PriceType,
      PriceDenominations: productDtls[0].PriceDenominations,
      PriceMin: productDtls[0].PriceMin,
      PriceMax: productDtls[0].PriceMax,
      PriceCurrencyCode: productDtls[0].PriceCurrencyCode,
      PriceCurrencySymbol: productDtls[0].PriceCurrencySymbol,
      PriceCurrencyNumericCode: productDtls[0].PriceCurrencyNumericCode,
      ImgThumbnail: productDtls[0].ImgThumbnail,
      ImgMobile: productDtls[0].ImgMobile,
      ImgBase: productDtls[0].ImgBase,
      ImgSmall: productDtls[0].ImgSmall,
      quantity: quantity,
      price: parseFloat(enteredPrice),
      totalPrice: parseFloat(enteredPrice) * quantity,
      availableAmtInCart: originalAvailableAmt,
    };

    // Dispatch action to add item to Redux store
    dispatch(addToCart(cartItem));

    handleCloseBottomSheet();
  };

  // Calculate cart count
  const cartCount = cartItems.length;

  const handlePlatformPress = (product: GiftCardProductListItem) => {
    fetchProductDtlsDetails(product.ProductId);
    setQuantity(0);
    setEnteredPrice('');
    setSelectedDenomination('');
    setPriceError('');
    setIsBottomSheetVisible(true);
  };

  const handleCloseBottomSheet = () => {
    setIsBottomSheetVisible(false);
    setTimeout(() => {
      setProductDtls([]);
      setEnteredPrice('');
      setSelectedDenomination('');
      setPriceError('');
    }, 300);
  };

  const handleDenominationSelect = (denomination: string) => {
    setSelectedDenomination(denomination);
    setEnteredPrice(denomination);
    setQuantity(0);
    setPriceError('');
  };

  const handlePriceChange = (text: string) => {
    const filteredText = text.replace(/[^0-9]/g, '');
    setEnteredPrice(filteredText);
    if (filteredText !== selectedDenomination) {
      setSelectedDenomination('');
    }
    setQuantity(0);
    if (
      productDtls.length > 0 &&
      productDtls[0].PriceType?.toUpperCase() === 'RANGE'
    ) {
      const price = parseFloat(filteredText);
      const minPrice = productDtls[0].PriceMin;
      const maxPrice = productDtls[0].PriceMax;
      if (filteredText === '' || isNaN(price)) {
        setPriceError('');
      } else if (minPrice !== undefined && price < minPrice) {
        setPriceError(
          `Price must be at least ${
            productDtls[0].PriceCurrencySymbol || '₹'
          }${minPrice.toLocaleString()}`,
        );
      } else if (maxPrice !== undefined && price > maxPrice) {
        setPriceError(
          `Price cannot exceed ${
            productDtls[0].PriceCurrencySymbol || '₹'
          }${maxPrice.toLocaleString()}`,
        );
      } else {
        setPriceError('');
      }
    } else {
      setPriceError('');
    }
  };

  const toggleFavorite = (productId: number | string) => {
    const id = typeof productId === 'number' ? productId.toString() : productId;
    setFavoritedPlatforms(prev => {
      if (prev.includes(id)) {
        return prev.filter(pid => pid !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const OnPressSelectedCategory = (category: string) => {
    setSelectedCategory(category);
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({y: 0, animated: true});
    }
  };

  const handleCartPress = () => {
    navigation.push('MainStack', {
      screen: COMMON_APP_ROUTE_NAME.CartDetails,
    });
  };

  return (
    <View style={styles.container}>
      <CustomPageHeader
        navigation={navigation}
        headerTitle={'Redeem Reward'}
        borderRadius={10}
        showCartIcon={true}
        cartCount={cartCount}
        onCartPress={handleCartPress}
        children={
          <RewardRedeemHeader
            totalAvailablePoints={totalAvailablePoints}
            categories={categories}
            selectedCategory={selectedCategory}
            onPressSelectedCategory={OnPressSelectedCategory}
            isLoading={isLoading}
          />
        }
      />
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <View style={styles.platformsContainer}>
            <RewardCardShimmer count={8} />
          </View>
        ) : filteredProducts.length > 0 ? (
          <View style={styles.platformsContainer}>
            {filteredProducts.map(product => {
              const productId = product.ProductId.toString();
              const isFavorited = favoritedPlatforms.includes(productId);
              const isInCart = cartItems.some(
                item => item.id === product.ProductId,
              );
              return (
                <TouchableOpacity
                  key={product.ProductId}
                  style={styles.platformCard}
                  activeOpacity={0.7}
                  onPress={() => handlePlatformPress(product)}>
                  <CustomCards>
                    <View style={styles.cardContainer}>
                      <TouchableOpacity
                        onPress={e => {
                          e.stopPropagation();
                          toggleFavorite(product.ProductId);
                        }}
                        style={styles.heartButtonCard}>
                        <MaterialCommunityIcons
                          name={isInCart ? 'heart' : 'heart-outline'}
                          size={18}
                          color={
                            isInCart ? Colors.color_red : Colors.color_gray
                          }
                        />
                      </TouchableOpacity>

                      <View style={styles.brandLogoContainer}>
                        {product.ImgSmall ? (
                          <Image
                            source={{uri: product.ImgSmall}}
                            style={styles.brandImage}
                            resizeMode="contain"
                          />
                        ) : (
                          <FontAwesome
                            name="gift"
                            size={40}
                            color={Colors.primary_shades_bg_5}
                          />
                        )}
                      </View>

                      <Text style={styles.productTitle} numberOfLines={2}>
                        {product.ProductName}
                      </Text>
                      <Text style={styles.productSubTitle} numberOfLines={2}>
                        {product.ShortDesc}
                      </Text>
                    </View>
                  </CustomCards>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <NoDataFound isApiCall={isApiCall} />
        )}
      </ScrollView>

      <CustomBottomSheet
        isVisible={isBottomSheetVisible}
        onClose={handleCloseBottomSheet}
        sheetTitle=""
        hideCloseButton={true}>
        <GiftCardDetailsBottomSheet
          productDtls={productDtls}
          isApiCallingDetails={isApiCallingDetails}
          totalAvailablePoints={totalAvailablePoints}
          enteredPrice={enteredPrice}
          selectedDenomination={selectedDenomination}
          quantity={quantity}
          priceError={priceError}
          onClose={handleCloseBottomSheet}
          onDenominationSelect={handleDenominationSelect}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onAddToCart={handleAddToCart}
          onPriceChange={handlePriceChange}
        />
      </CustomBottomSheet>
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
    paddingTop: 12,
    paddingBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 20,
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 4,
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
  },
  tabText: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.color_dark_gray,
  },
  platformsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'stretch',
  },
  platformCard: {
    width: '48%',
    minWidth: 150,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 0,
    alignSelf: 'stretch',
  },
  emptyCategory: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyCategoryText: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
    marginTop: 12,
    textAlign: 'center',
  },
  cardContainer: {
    padding: 12,
    minHeight: 175,
    justifyContent: 'center',
  },
  bestsellerBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#20B2AA',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 4,
    zIndex: 2,
  },
  bestsellerText: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
    letterSpacing: 0.5,
  },
  heartButtonCard: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 2,
    padding: 4,
  },
  brandLogoContainer: {
    width: '100%',
    height: 70,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 6,
    overflow: 'hidden',
    // backgroundColor: Colors.primary_tints_bg_10,
  },
  brandImage: {
    width: '100%',
    height: 70,
    borderRadius: 8,
  },
  deliveryInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
    gap: 4,
  },
  deliveryDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.color_gray,
  },
  deliveryText: {
    fontSize: FontSize.extraSmallFontsSize - 1,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
  },
  productTitle: {
    fontSize: 12,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
  },
  productSubTitle: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
  },
  pricingContainer: {
    marginBottom: 6,
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  discountPercentage: {
    fontSize: FontSize.smallFontsSize - 1,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.GreenColor,
  },
  originalPrice: {
    fontSize: FontSize.smallFontsSize - 1,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.color_gray,
    textDecorationLine: 'line-through',
    marginLeft: 4,
  },
  discountedPrice: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
  },
  simplePrice: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.textColor,
  },
  alternativePaymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
    marginBottom: 6,
  },
  orPayText: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
  },
  alternativePrice: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.textColor,
  },
  plusSign: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
  },
  pointsBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.color_yellow + '20',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },
  pointsBadgeSmallText: {
    fontSize: FontSize.extraSmallFontsSize - 1,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.color_yellow,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginBottom: 4,
  },
  deliveryDateText: {
    fontSize: FontSize.extraSmallFontsSize - 1,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.lightGreyText,
  },
  pointsCard: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  pointsGradient: {
    padding: 20,
  },
  pointsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pointsIconWrapper: {
    marginRight: 16,
  },
  pointsIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.full_white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.full_white + '40',
  },
  pointsIconText: {
    fontSize: 28,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
  },
  pointsInfo: {
    flex: 1,
  },
  pointsLabel: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.full_white + 'CC',
    marginBottom: 4,
  },
  pointsValue: {
    fontSize: 32,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
  },
  maxRewardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  maxRewardsText: {
    fontSize: FontSize.smallFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.full_white + 'CC',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.full_white + '30',
    marginVertical: 16,
  },
  redemptionSection: {
    backgroundColor: Colors.full_white + '15',
    borderRadius: 12,
    padding: 16,
  },
  pointsPerUnitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pointsBadge: {
    backgroundColor: Colors.full_white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 12,
  },
  pointsBadgeText: {
    fontSize: 24,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
  },
  eachText: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
  },
  quantitySection: {
    marginBottom: 16,
  },
  quantityLabel: {
    fontSize: FontSize.bodyFontsSize,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
    marginBottom: 8,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.full_white + '25',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityDisplay: {
    backgroundColor: Colors.full_white,
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 16,
  },
  quantityText: {
    fontSize: 24,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.primary_shades_bg_5,
  },
  totalPointsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.full_white + '20',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  totalPointsLabel: {
    fontSize: FontSize.captionFontsSize,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.full_white,
  },
  totalPointsValue: {
    fontSize: 20,
    fontFamily: Fonts.PoppinsBold,
    color: Colors.full_white,
  },
  addToCartButton: {
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: Colors.dark_black,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addToCartGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
  },
  addToCartText: {
    fontSize: FontSize.captionFontsSize,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.full_white,
  },
  infoSection: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.primary_tints_bg_10,
    padding: 16,
    borderRadius: 12,
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary_shades_bg_5,
  },
  infoText: {
    flex: 1,
    fontSize: FontSize.smallFontsSize,
    fontFamily: Fonts.PoppinsRegular,
    color: Colors.textColor,
    marginLeft: 12,
    lineHeight: 20,
  },
  noDataText: {
    fontSize: 12,
    color: Colors.RedColor,
    textAlign: 'left',
    lineHeight: 18,
  },
});

export default RedeemReward;
