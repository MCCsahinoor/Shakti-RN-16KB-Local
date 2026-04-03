import React from 'react';
import { View, StyleSheet } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PendingCNCardShimmer = () => (
    <View style={styles.container}>
        <View style={styles.card}>
            <View style={styles.leftSection}>
                <ShimmerPlaceholder
                    style={styles.icon}
                    shimmerColors={ShimmerColors}
                />
                <View style={styles.textContainer}>
                    <ShimmerPlaceholder
                        style={styles.dateLabel}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.dateValue}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>
            <View style={styles.rightSection}>
                <View style={styles.amountContainer}>
                    <ShimmerPlaceholder
                        style={styles.amountLabel}
                        shimmerColors={ShimmerColors}
                    />
                    <ShimmerPlaceholder
                        style={styles.amountValue}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        marginBottom: 8,
        paddingHorizontal: 12,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        minHeight: 60,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        paddingTop: 10,
    },
    icon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: 10,
    },
    textContainer: {
        flex: 1,
    },
    dateLabel: {
        width: 60,
        height: 11,
        borderRadius: 3,
        marginBottom: 2,
    },
    dateValue: {
        width: 100,
        height: 14,
        borderRadius: 4,
    },
    rightSection: {
        alignItems: 'flex-end',
    },
    amountContainer: {
        alignItems: 'flex-end',
    },
    amountLabel: {
        width: 40,
        height: 11,
        borderRadius: 3,
        marginBottom: 2,
    },
    amountValue: {
        width: 80,
        height: 16,
        borderRadius: 4,
    },
});

export default PendingCNCardShimmer;
