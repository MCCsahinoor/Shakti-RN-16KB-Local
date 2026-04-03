import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SakshamStockReceiptDetailsShimmer = () => {
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.headerSection}>
        {/* Dealer Info Card Shimmer */}
        <View style={styles.dealerInfoShimmer}>
          <CustomCards style={styles.cardBox}>
            <LinearGradient
              colors={[
                Colors.primary_shades_bg_1,
                Colors.primary_shades_bg_3,
                Colors.primary_shades_bg_5,
              ]}
              style={styles.dealerGradient}>
              <View style={styles.dealerContent}>
                <ShimmerPlaceholder
                  style={styles.dealerIconShimmer}
                  shimmerColors={[
                    Colors.full_white + '40',
                    Colors.full_white + '80',
                    Colors.full_white + '40',
                  ]}
                />
                <View style={styles.dealerTextContainer}>
                  <ShimmerPlaceholder
                    style={styles.dealerNameShimmer}
                    shimmerColors={[
                      Colors.full_white + '40',
                      Colors.full_white + '80',
                      Colors.full_white + '40',
                    ]}
                  />
                  <View style={styles.dealerDetailsRow}>
                    <ShimmerPlaceholder
                      style={styles.dealerOrderIdShimmer}
                      shimmerColors={[
                        Colors.full_white + '30',
                        Colors.full_white + '60',
                        Colors.full_white + '30',
                      ]}
                    />
                    <ShimmerPlaceholder
                      style={styles.dealerDateShimmer}
                      shimmerColors={[
                        Colors.full_white + '30',
                        Colors.full_white + '60',
                        Colors.full_white + '30',
                      ]}
                    />
                  </View>
                </View>
              </View>
            </LinearGradient>
          </CustomCards>
        </View>

        {/* Document and Remarks Section Shimmer */}
        <View style={styles.documentSectionShimmer}>
          <CustomCards>
            <View style={styles.documentContent}>
              <View style={styles.documentHeader}>
                <ShimmerPlaceholder
                  style={styles.documentTitleShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.uploadButtonShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
              <View style={styles.remarksSection}>
                <ShimmerPlaceholder
                  style={styles.remarksLabelShimmer}
                  shimmerColors={ShimmerColors}
                />
                <ShimmerPlaceholder
                  style={styles.remarksInputShimmer}
                  shimmerColors={ShimmerColors}
                />
              </View>
            </View>
          </CustomCards>
        </View>
      </View>

      {/* Stock Receipt Items Shimmer */}
      <View style={styles.itemsSection}>
        {[1, 2, 3, 4, 5].map((item, index) => (
          <View key={index} style={styles.itemShimmer}>
            <CustomCards>
              <View style={styles.itemContent}>
                <View style={styles.leftSide}>
                  <View style={styles.skuHeader}>
                    <ShimmerPlaceholder
                      style={styles.skuTitleShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.skuCodeShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                  <View style={styles.skuDetails}>
                    <View style={styles.detailRow}>
                      <ShimmerPlaceholder
                        style={styles.priceIconShimmer}
                        shimmerColors={ShimmerColors}
                      />
                      <ShimmerPlaceholder
                        style={styles.priceTextShimmer}
                        shimmerColors={ShimmerColors}
                      />
                    </View>
                  </View>
                </View>
                <View style={styles.rightSide}>
                  <View style={styles.quantityContainer}>
                    <ShimmerPlaceholder
                      style={styles.quantityButtonShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.quantityInputShimmer}
                      shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                      style={styles.quantityButtonShimmer}
                      shimmerColors={ShimmerColors}
                    />
                  </View>
                </View>
              </View>
            </CustomCards>
          </View>
        ))}
      </View>

      {/* Footer Shimmer */}
      <View style={styles.footerShimmer}>
        <LinearGradient
          colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
          style={styles.totalValueGradient}>
          <View style={styles.totalValueContent}>
            <View style={styles.totalValueLeft}>
              <ShimmerPlaceholder
                style={styles.totalValueLabelShimmer}
                shimmerColors={[
                  Colors.full_white + '40',
                  Colors.full_white + '80',
                  Colors.full_white + '40',
                ]}
              />
              <ShimmerPlaceholder
                style={styles.totalValueSubtextShimmer}
                shimmerColors={[
                  Colors.full_white + '30',
                  Colors.full_white + '60',
                  Colors.full_white + '30',
                ]}
              />
            </View>
            <View style={styles.totalValueRight}>
              <ShimmerPlaceholder
                style={styles.totalValueAmountShimmer}
                shimmerColors={[
                  Colors.full_white + '40',
                  Colors.full_white + '80',
                  Colors.full_white + '40',
                ]}
              />
            </View>
          </View>
        </LinearGradient>
        <View style={styles.submitButtonContainer}>
          <ShimmerPlaceholder
            style={styles.submitButtonShimmer}
            shimmerColors={ShimmerColors}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBackground,
  },
  headerSection: {
    padding: 5,
    backgroundColor: Colors.pageBackground,
    zIndex: 2,
    gap: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: Colors.primary_shades_bg_5 + '50',
  },
  dealerInfoShimmer: {
    marginBottom: 6,
  },
  cardBox: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.primary_tints_bg_10,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  dealerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    position: 'relative',
  },
  dealerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
  },
  dealerIconShimmer: {
    width: 18,
    height: 18,
    borderRadius: 9,
    marginRight: 10,
  },
  dealerTextContainer: {
    flex: 1,
  },
  dealerNameShimmer: {
    width: '80%',
    height: 16,
    borderRadius: 4,
    marginBottom: 4,
  },
  dealerDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dealerOrderIdShimmer: {
    width: '60%',
    height: 12,
    borderRadius: 3,
  },
  dealerDateShimmer: {
    width: '30%',
    height: 12,
    borderRadius: 3,
  },
  documentSectionShimmer: {
    marginBottom: 5,
  },
  documentContent: {
    padding: 10,
  },
  documentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  documentTitleShimmer: {
    width: '50%',
    height: 14,
    borderRadius: 4,
  },
  uploadButtonShimmer: {
    width: 60,
    height: 24,
    borderRadius: 16,
  },
  remarksSection: {
    marginTop: 5,
  },
  remarksLabelShimmer: {
    width: '30%',
    height: 12,
    borderRadius: 3,
    marginBottom: 5,
  },
  remarksInputShimmer: {
    width: '100%',
    height: 40,
    borderRadius: 6,
  },
  itemsSection: {
    padding: 10,
    gap: 10,
  },
  itemShimmer: {
    marginBottom: 5,
  },
  itemContent: {
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSide: {
    flex: 1,
    marginRight: 15,
  },
  skuHeader: {
    marginBottom: 8,
  },
  skuTitleShimmer: {
    width: '90%',
    height: 16,
    borderRadius: 4,
    marginBottom: 6,
  },
  skuCodeShimmer: {
    width: '40%',
    height: 12,
    borderRadius: 3,
  },
  skuDetails: {
    marginTop: 5,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priceIconShimmer: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  priceTextShimmer: {
    width: '30%',
    height: 12,
    borderRadius: 3,
  },
  rightSide: {
    alignItems: 'center',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quantityButtonShimmer: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  quantityInputShimmer: {
    width: 50,
    height: 32,
    borderRadius: 6,
  },
  footerShimmer: {
    paddingHorizontal: 10,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.primary_tints_bg_10,
  },
  totalValueGradient: {
    borderRadius: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: Colors.primary_shades_bg_5,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  totalValueContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginBottom: 6,
    marginTop: 6,
  },
  totalValueLeft: {
    flex: 1,
  },
  totalValueLabelShimmer: {
    width: '70%',
    height: 14,
    borderRadius: 4,
    marginBottom: 4,
  },
  totalValueSubtextShimmer: {
    width: '50%',
    height: 12,
    borderRadius: 3,
  },
  totalValueRight: {
    alignItems: 'flex-end',
  },
  totalValueAmountShimmer: {
    width: '40%',
    height: 16,
    borderRadius: 4,
  },
  submitButtonContainer: {
    marginBottom: 6,
  },
  submitButtonShimmer: {
    width: '100%',
    height: 40,
    borderRadius: 6,
  },
});

export default SakshamStockReceiptDetailsShimmer;
