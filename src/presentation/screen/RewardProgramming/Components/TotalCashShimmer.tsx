// TotalCashShimmer.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const TotalCashShimmer = () => {
    return (
        <View style={styles.totalCashContainer}>
            <View style={styles.totalCashCard}>
                <View style={styles.totalCashContent}>
                    <View style={styles.cashInfo}>
                        <ShimmerPlaceholder style={styles.labelShimmer} shimmerColors={ShimmerColors} />
                        <ShimmerPlaceholder style={styles.amountShimmer} shimmerColors={ShimmerColors} />
                    </View>
                    <ShimmerPlaceholder style={styles.iconShimmer} shimmerColors={ShimmerColors} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    totalCashContainer: {
        paddingHorizontal: 12,
        marginBottom: 15,
    },
    totalCashCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 12,
        padding: 12,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_5 + '50',
    },
    totalCashContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    cashInfo: {
        flex: 1,
    },
    labelShimmer: {
        width: 150,
        height: 14,
        borderRadius: 4,
        marginBottom: 6,
    },
    amountShimmer: {
        width: 100,
        height: 22,
        borderRadius: 4,
    },
    iconShimmer: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
});

export default TotalCashShimmer;
