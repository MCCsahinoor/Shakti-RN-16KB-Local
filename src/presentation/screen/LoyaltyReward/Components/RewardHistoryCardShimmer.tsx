import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const RewardHistoryCardShimmer = () => {
    return (
        <View style={styles.cardContainer}>
            {/* Header Section */}
            <View style={styles.headerSection}>
                {/* Icon Shimmer */}
                <ShimmerPlaceholder
                    style={styles.iconShimmer}
                    shimmerColors={ShimmerColors}
                />

                {/* Content Section */}
                <View style={styles.contentSection}>
                    {/* Product Name Row */}
                    <View style={styles.productNameRow}>
                        <ShimmerPlaceholder
                            style={styles.productNameShimmer}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.statusBadgeShimmer}
                            shimmerColors={ShimmerColors}
                        />
                    </View>

                    {/* Description Shimmer */}
                    <View style={styles.descriptionContainer}>
                        <ShimmerPlaceholder
                            style={styles.descriptionShimmer}
                            shimmerColors={ShimmerColors}
                        />
                    </View>
                </View>
            </View>

            {/* Order Details Section */}
            <View style={styles.orderDetailsSection}>
                <View style={styles.orderDetailRow}>
                    <ShimmerPlaceholder
                        style={styles.orderDetailLabelShimmer}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.orderDetailValueShimmer}
                        shimmerColors={ShimmerColors}
                    />
                </View>
                <View style={styles.orderDetailRow}>
                    <ShimmerPlaceholder
                        style={styles.orderDetailLabelShimmer}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.orderDetailValueShimmer}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>

            {/* Bottom Section */}
            <View style={styles.bottomSection}>
                <View style={styles.amountQtyRow}>
                    <ShimmerPlaceholder
                        style={styles.amountShimmer}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.qtyShimmer}
                        shimmerColors={ShimmerColors}
                    />
                </View>
                <ShimmerPlaceholder
                    style={styles.totalShimmer}
                    shimmerColors={ShimmerColors}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    iconShimmer: {
        width: 50,
        height: 50,
        borderRadius: 8,
        marginRight: 12,
    },
    contentSection: {
        flex: 1,
    },
    productNameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    productNameShimmer: {
        height: 16,
        borderRadius: 4,
        flex: 1,
        marginRight: 8,
    },
    statusBadgeShimmer: {
        width: 60,
        height: 20,
        borderRadius: 6,
    },
    descriptionContainer: {
        marginTop: 4,
    },
    descriptionShimmer: {
        height: 12,
        borderRadius: 4,
        width: '80%',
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
        gap: 8,
    },
    orderDetailLabelShimmer: {
        width: 80,
        height: 12,
        borderRadius: 4,
    },
    orderDetailValueShimmer: {
        width: 120,
        height: 12,
        borderRadius: 4,
    },
    bottomSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    amountQtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    amountShimmer: {
        width: 90,
        height: 14,
        borderRadius: 4,
    },
    qtyShimmer: {
        width: 60,
        height: 14,
        borderRadius: 4,
    },
    totalShimmer: {
        width: 80,
        height: 14,
        borderRadius: 4,
    },
});

export default RewardHistoryCardShimmer;
