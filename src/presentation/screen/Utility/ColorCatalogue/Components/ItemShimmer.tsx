import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ItemShimmer = () => {
    return (
        <View style={styles.cardsContainer}>
            {Array.from({ length: 9 }).map((_, idx) => (
                <View key={`second-${idx}`} style={styles.categoryCard}>
                    <View style={styles.cardContainer}>
                        <ShimmerPlaceholder
                            style={styles.cardShimmer}
                            shimmerColors={ShimmerColors}
                        />
                    </View>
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
    categoryCard: {
        width: '31%',
        marginBottom: 10,
    },
    cardContainer: {
        height: 120,
        borderRadius: 12,
        overflow: 'hidden',
    },
    cardShimmer: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
});

export default ItemShimmer;
