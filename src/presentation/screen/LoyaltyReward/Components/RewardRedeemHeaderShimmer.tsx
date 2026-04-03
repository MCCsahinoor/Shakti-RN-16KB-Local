import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const RewardRedeemHeaderShimmer: React.FC = () => {
    return (
        <View style={styles.fixedHeaderSection}>
            {/* Available Rewards Points Header Shimmer */}
            <View style={styles.sectionHeader}>
                {/* Title Shimmer */}
                <ShimmerPlaceholder
                    style={styles.sectionTitleShimmer}
                    shimmerColors={ShimmerColors}
                />

                {/* Badge Shimmer */}
                <View style={styles.totalPointsBadge}>
                    <ShimmerPlaceholder
                        style={styles.badgeIconShimmer}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.badgeTextShimmer}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>

            {/* Category Filter Chips Shimmer */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.categoryScrollView}
                contentContainerStyle={styles.categoryScrollContent}>
                {[1, 2, 3, 4].map((_, index) => (
                    <View key={index} style={styles.categoryChip}>
                        <ShimmerPlaceholder
                            style={styles.categoryChipTextShimmer}
                            shimmerColors={ShimmerColors}
                        />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    fixedHeaderSection: {
        backgroundColor: Colors.pageBackground,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 6,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_light_gray + '50',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitleShimmer: {
        width: 160,
        height: 16,
        borderRadius: 4,
    },
    totalPointsBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary_tints_bg_10,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 14,
        gap: 3,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '20',
    },
    badgeIconShimmer: {
        width: 13,
        height: 13,
        borderRadius: 6.5,
    },
    badgeTextShimmer: {
        width: 40,
        height: 12,
        borderRadius: 4,
    },
    categoryScrollView: {
        marginBottom: 6,
    },
    categoryScrollContent: {
        paddingRight: 16,
        gap: 4,
    },
    categoryChip: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
        backgroundColor: Colors.full_white,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '30',
        marginRight: 5,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        minWidth: 60,
    },
    categoryChipTextShimmer: {
        width: 50,
        height: 14,
        borderRadius: 4,
    },
});

export default RewardRedeemHeaderShimmer;

