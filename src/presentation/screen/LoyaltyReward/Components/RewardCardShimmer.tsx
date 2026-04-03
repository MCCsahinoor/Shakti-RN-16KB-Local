import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface RewardCardShimmerProps {
    count?: number;
}

const RewardCardShimmer: React.FC<RewardCardShimmerProps> = ({ count = 8 }) => {
    return (
        <>
            {Array.from({ length: count }).map((_, index) => (
                <View key={index} style={styles.platformCard}>
                    <View style={styles.cardContainer}>
                        {/* Heart Icon Shimmer - Top Right */}
                        <View style={styles.heartButtonCard}>
                            <ShimmerPlaceholder
                                style={styles.heartIconShimmer}
                                shimmerColors={ShimmerColors}
                            />
                        </View>

                        {/* Brand Logo/Image Shimmer */}
                        <View style={styles.brandLogoContainer}>
                            <ShimmerPlaceholder
                                style={styles.brandImageShimmer}
                                shimmerColors={ShimmerColors}
                            />
                        </View>

                        {/* Product Title Shimmer */}
                        <ShimmerPlaceholder
                            style={styles.productTitleShimmer}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.productTitleShimmer2}
                            shimmerColors={ShimmerColors}
                        />

                        {/* Product Subtitle Shimmer */}
                        <ShimmerPlaceholder
                            style={styles.productSubTitleShimmer}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.productSubTitleShimmer2}
                            shimmerColors={ShimmerColors}
                        />
                    </View>
                </View>
            ))}
        </>
    );
};

const styles = StyleSheet.create({
    platformCard: {
        width: '48%',
        minWidth: 150,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 12,
        alignSelf: 'stretch',
    },
    cardContainer: {
        backgroundColor: Colors.full_white,
        padding: 12,
        borderRadius: 12,
        position: 'relative',
        flex: 1,
        height: '100%',
    },
    heartButtonCard: {
        position: 'absolute',
        top: 8,
        right: 8,
        zIndex: 2,
        padding: 4,
    },
    heartIconShimmer: {
        width: 18,
        height: 18,
        borderRadius: 9,
    },
    brandLogoContainer: {
        width: '100%',
        height: 70,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 4,
        marginBottom: 6,
    },
    brandImageShimmer: {
        width: '100%',
        height: 70,
        borderRadius: 8,
    },
    productTitleShimmer: {
        width: '85%',
        height: 16,
        borderRadius: 4,
        marginBottom: 4,
    },
    productTitleShimmer2: {
        width: '60%',
        height: 16,
        borderRadius: 4,
        marginBottom: 4,
    },
    productSubTitleShimmer: {
        width: '90%',
        height: 12,
        borderRadius: 4,
        marginBottom: 2,
    },
    productSubTitleShimmer2: {
        width: '70%',
        height: 12,
        borderRadius: 4,
        marginBottom: 4,
    },
});

export default RewardCardShimmer;

