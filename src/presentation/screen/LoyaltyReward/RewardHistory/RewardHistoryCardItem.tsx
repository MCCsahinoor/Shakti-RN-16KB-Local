import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {Colors, Fonts, FontSize} from '../../../theme/theme';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CustomCards from '../../../components/CustomCards';

interface RewardHistoryCardItemProps {
  item: any;
  onPress?: boolean | (() => void);
  onShare?: (item: any) => void;
}

const RewardHistoryCardItem: React.FC<RewardHistoryCardItemProps> = ({
  item,
  onPress,
  onShare,
}) => {
  const handlePress = () => {
    if (typeof onPress === 'function') {
      onPress();
    }
  };

  const isPressable = typeof onPress === 'function' || onPress === true;
  const isDisabled = onPress === false;

  return (
    <TouchableOpacity
      style={styles.cartItemCard}
      onPress={isPressable ? handlePress : undefined}
      disabled={isDisabled}
      activeOpacity={isPressable ? 0.7 : 1}>
      <CustomCards>
        <View style={{padding: 10}}>
          <View style={styles.cartItemHeader}>
            <View style={styles.itemIconContainer}>
              {item.product_img_thumbnail ? (
                <Image
                  source={{
                    uri: item.product_img_thumbnail,
                  }}
                  style={styles.itemIconImage}
                  resizeMode="contain"
                />
              ) : (
                <View
                  style={[
                    styles.itemIcon,
                    {backgroundColor: Colors.primary_shades_bg_5 + '15'},
                  ]}>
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
                <Text
                  style={styles.itemName}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {item.ProductName || ''}
                </Text>
                {(item.order_status || item.OrderStatus) && (
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          (
                            item.order_status ||
                            item.OrderStatus ||
                            ''
                          ).toUpperCase() === 'PENDING'
                            ? Colors.primary_shades_bg_5 + '20'
                            : Colors.primary_shades_bg_5 + '20',
                      },
                    ]}>
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            (
                              item.order_status ||
                              item.OrderStatus ||
                              ''
                            ).toUpperCase() === 'PENDING'
                              ? Colors.primary_shades_bg_5
                              : Colors.primary_shades_bg_5,
                        },
                      ]}>
                      {item.order_status || item.OrderStatus || ''}
                    </Text>
                  </View>
                )}
                {item.ShowCardYN == 'Y' && (
                  <TouchableOpacity
                    style={styles.shareButton}
                    onPress={() => {
                      if (onShare) {
                        onShare(item);
                      }
                    }}
                    hitSlop={{top: 5, bottom: 10, left: 5, right: 5}}>
                    <FontAwesome
                      name="share-alt"
                      size={16}
                      color={Colors.primary_shades_bg_5}
                    />
                  </TouchableOpacity>
                )}
              </View>
              {item.ProductShortDesc && (
                <Text
                  style={styles.itemDescription}
                  numberOfLines={2}
                  ellipsizeMode="tail">
                  {item.ProductShortDesc}
                </Text>
              )}
            </View>
          </View>
          {(item.order_refno ||
            item.OrderRefNo ||
            item.order_status ||
            item.OrderStatus ||
            item.ordered_on ||
            item.OrderedOn) && (
            <View style={styles.orderDetailsSection}>
              {item.order_refno || item.OrderRefNo ? (
                <View style={styles.orderDetailRow}>
                  <Text style={styles.orderDetailLabel}>Order Ref No: </Text>
                  <Text style={styles.orderDetailValue}>
                    {item.order_refno || item.OrderRefNo || ''}
                  </Text>
                </View>
              ) : null}
              {item.ordered_on || item.OrderedOn ? (
                <View style={styles.orderDetailRow}>
                  <Text style={styles.orderDetailLabel}>Ordered On: </Text>
                  <Text style={styles.orderDetailValue}>
                    {item.ordered_on || item.OrderedOn || ''}
                  </Text>
                </View>
              ) : null}
            </View>
          )}
          <View style={styles.cartItemBottomSection}>
            <View style={styles.amountQtyRow}>
              <View style={styles.amountContainer}>
                <Text style={styles.amountLabel}>Product Price: </Text>
                <Text style={styles.amountValue}>
                  {item.PriceCurrencySymbol ||
                    item.ProductPriceCurrencySymbol ||
                    '₹'}
                  {(
                    (item.price ?? item.ProductPrice ?? 0) ||
                    0
                  ).toLocaleString()}
                </Text>
              </View>
              <View style={styles.quantityControlsContainer}>
                <Text style={styles.quantityLabel}>Qty: </Text>
                <Text style={styles.quantityValue}>
                  {(
                    (item.quantity ?? item.OrderQty ?? 0) ||
                    0
                  ).toLocaleString()}
                </Text>
              </View>
              <View style={styles.totalPriceBottomRight}>
                <Text style={styles.totalPriceLabel}>Total: </Text>
                <Text style={styles.totalPriceValue}>
                  {item.PriceCurrencySymbol ||
                    item.ProductPriceCurrencySymbol ||
                    '₹'}
                  {(
                    (item.totalPrice ?? item.OrderTotalAmt ?? 0) ||
                    0
                  ).toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </CustomCards>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cartItemCard: {
    backgroundColor: Colors.full_white,
    borderRadius: 12,
    padding: 0,
    marginBottom: 12,
    position: 'relative',
  },
  shareButton: {
    padding: 4,
    marginLeft: 8,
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
    color: Colors.lightGreyText,
  },
  orderDetailsSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.primary_tints_bg_10,
    gap: 8,
  },
  orderDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  orderDetailLabel: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsMedium,
    color: Colors.textColor,
  },
  orderDetailValue: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsSemiBold,
    color: Colors.primary_shades_bg_5,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 8,
  },
  statusText: {
    fontSize: FontSize.extraSmallFontsSize,
    fontFamily: Fonts.PoppinsSemiBold,
  },
  cartItemBottomSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  amountQtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  quantityControlsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  totalPriceBottomRight: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
});

export default RewardHistoryCardItem;
