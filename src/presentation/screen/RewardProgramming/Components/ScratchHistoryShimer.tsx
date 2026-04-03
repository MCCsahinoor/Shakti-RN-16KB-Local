import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ScratchHistoryShimer = () => {
    return (
        <View style={styles.cardsContainer}>
            {[...Array(6)].map((_, index) => (
                <View key={index} style={styles.cardWrapper}>
                    <ShimmerPlaceholder style={styles.cardShimmer} shimmerColors={ShimmerColors} />
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    cardsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingTop: 10,
    },
    cardWrapper: {
        width: '48%',
        marginBottom: 15,
    },
    cardShimmer: {
        height: 185,          // Same as actual card height
        borderRadius: 12,     // Same border radius
        width: '100%',
    },
});

export default ScratchHistoryShimer;
