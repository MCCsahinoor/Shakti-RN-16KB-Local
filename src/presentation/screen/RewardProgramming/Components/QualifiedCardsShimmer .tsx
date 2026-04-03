// QualifiedCardsShimmer.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const QualifiedCardsShimmer = () => {
    return (
        <View style={styles.cardsSection}>
            <ShimmerPlaceholder style={styles.titleShimmer} shimmerColors={ShimmerColors} />
            <ShimmerPlaceholder style={styles.subtitleShimmer} shimmerColors={ShimmerColors} />
            <View style={styles.cardsGrid}>
                {[...Array(4)].map((_, index) => (
                    <View key={index} style={styles.cardContainer}>
                        <ShimmerPlaceholder style={styles.cardShimmer} shimmerColors={ShimmerColors} />
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardsSection: {
        marginHorizontal: 12,
        marginBottom: 20,
    },
    titleShimmer: {
        width: 180,
        height: 20,
        borderRadius: 6,
        marginBottom: 6,
    },
    subtitleShimmer: {
        width: 240,
        height: 14,
        borderRadius: 6,
        marginBottom: 12,
    },
    cardsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    cardContainer: {
        width: '48%',
        aspectRatio: 1,
        borderRadius: 8,
        marginBottom: 12,
    },
    cardShimmer: {
        width: '100%',
        height: '100%',
        borderRadius: 8,
    },
});

export default QualifiedCardsShimmer;
