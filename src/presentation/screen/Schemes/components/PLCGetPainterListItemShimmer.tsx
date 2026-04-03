import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const PLCGetPainterListItemShimmer = () => {
    return (
        <View style={styles.schemeCard}>
            <View style={styles.cardContent}>
                <View style={styles.textContainer}>
                    {/* Painter name shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder
                            style={styles.icon}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.painterName}
                            shimmerColors={ShimmerColors}
                        />
                    </View>

                    {/* Mobile shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder
                            style={styles.icon}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.mobile}
                            shimmerColors={ShimmerColors}
                        />
                    </View>

                    {/* Pending Volume shimmer */}
                    <View style={styles.row}>
                        <ShimmerPlaceholder
                            style={styles.icon}
                            shimmerColors={ShimmerColors}
                        />
                        <ShimmerPlaceholder
                            style={styles.volume}
                            shimmerColors={ShimmerColors}
                        />
                    </View>
                </View>

                {/* Optional icon shimmer */}
                <ShimmerPlaceholder
                    style={styles.arrowIcon}
                    shimmerColors={ShimmerColors}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    schemeCard: {
        borderRadius: 10,
        marginBottom: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        overflow: 'hidden',
        backgroundColor: Colors.full_white,
        padding: 10,
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    textContainer: {
        flex: 1,
        gap: 10,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    icon: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    painterName: {
        width: '60%',
        height: 14,
        borderRadius: 4,
    },
    mobile: {
        width: '50%',
        height: 12,
        borderRadius: 4,
    },
    volume: {
        width: '70%',
        height: 12,
        borderRadius: 4,
    },
    arrowIcon: {
        width: 20,
        height: 20,
        borderRadius: 10,
        alignSelf: 'flex-start',
    },
});

export default PLCGetPainterListItemShimmer;
