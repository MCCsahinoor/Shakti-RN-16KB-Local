import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PLCGetProductListItemShimmer = () => {
    return (
        <View style={styles.schemeCard}>
            <View style={styles.cardContent}>
                <View style={styles.textContainer}>
                    {/* Scheme name shimmer */}
                    <ShimmerPlaceholder
                        style={styles.schemeName}
                        shimmerColors={ShimmerColors}
                    />

                    {/* Period shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder style={styles.icon} shimmerColors={ShimmerColors} />
                        <ShimmerPlaceholder style={styles.periodText} shimmerColors={ShimmerColors} />
                    </View>

                    {/* Painter name shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder style={styles.icon} shimmerColors={ShimmerColors} />
                        <ShimmerPlaceholder style={styles.painterName} shimmerColors={ShimmerColors} />
                    </View>

                    {/* Mobile shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder style={styles.icon} shimmerColors={ShimmerColors} />
                        <ShimmerPlaceholder style={styles.mobile} shimmerColors={ShimmerColors} />
                    </View>

                    {/* Pending volume shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder style={styles.icon} shimmerColors={ShimmerColors} />
                        <ShimmerPlaceholder style={styles.volumeBox} shimmerColors={ShimmerColors} />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    schemeCard: {
        borderRadius: 10,
        marginBottom: 10,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        overflow: 'hidden',
        backgroundColor: Colors.full_white,
    },
    cardContent: {
        flexDirection: 'row',
        padding: 10,
    },
    textContainer: {
        flex: 1,
        gap: 10,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    icon: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    schemeName: {
        width: '70%',
        height: 18,
        borderRadius: 4,
        marginBottom: 6,
    },
    periodText: {
        width: '60%',
        height: 14,
        borderRadius: 4,
    },
    painterName: {
        width: '60%',
        height: 14,
        borderRadius: 4,
    },
    mobile: {
        width: '50%',
        height: 14,
        borderRadius: 4,
    },
    volumeBox: {
        width: '70%',
        height: 18,
        borderRadius: 50,
    },
});

export default PLCGetProductListItemShimmer;
