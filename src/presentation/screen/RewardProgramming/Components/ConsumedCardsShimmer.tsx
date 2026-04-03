// ConsumedCardsShimmer.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import { ShimmerColors } from '../../../theme/theme';

const ConsumedCardsShimmer = () => {
    return (
        <View style={styles.container}>
            {[...Array(4)].map((_, index) => (
                <View key={index} style={styles.card}>
                    <ShimmerPlaceholder style={styles.image} shimmerColors={ShimmerColors} />
                    <ShimmerPlaceholder style={styles.text} shimmerColors={ShimmerColors} />
                    <ShimmerPlaceholder style={styles.textSmall} shimmerColors={ShimmerColors} />
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginBottom: 20,
    },
    card: {
        width: '48%',
        marginVertical: 8,
        height: 150,
        borderRadius: 12,
        backgroundColor: '#e0e0e0',
        padding: 10,
        justifyContent: 'space-between',
    },
    image: {
        height: 60,
        width: 60,
        borderRadius: 8,
        alignSelf: 'center',
    },
    text: {
        height: 20,
        borderRadius: 4,
        marginTop: 10,
        width: '60%',
        alignSelf: 'center',
    },
    textSmall: {
        height: 14,
        borderRadius: 4,
        width: '50%',
        alignSelf: 'center',
    },
});

export default ConsumedCardsShimmer;
