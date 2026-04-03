import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const TotalAmountCardShimmer = () => (
    <View style={styles.container}>
        <View style={styles.card}>
            <View style={styles.leftSection}>
                <ShimmerPlaceholder
                    style={styles.icon}
                    shimmerColors={ShimmerColors}
                />
                <View style={styles.textContainer}>
                    <ShimmerPlaceholder
                        style={styles.label}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.value}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>
            <ShimmerPlaceholder
                style={styles.lottie}
                shimmerColors={ShimmerColors}
            />
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginTop: 12,
        marginBottom: 6,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    icon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
    },
    label: {
        height: 12,
        borderRadius: 4,
        width: '60%',
        marginBottom: 4,
    },
    value: {
        height: 20,
        borderRadius: 6,
        width: '80%',
    },
    lottie: {
        width: 55,
        height: 55,
        borderRadius: 8,
    },
});

export default TotalAmountCardShimmer;
