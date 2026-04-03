import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, Fonts, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const FlexMonitoringDealerDataShimmer = ({ count = 2 }: { count?: number }) => {
    return (
        <View style={styles.container}>
            {Array.from({ length: count }).map((_, index) => (
                <View key={index}>
                    {/* Accordion Header Shimmer */}
                    <LinearGradient
                        colors={[
                            Colors.primary_shades_bg_3,
                            Colors.primary_shades_bg_5,
                        ]}
                        style={styles.accordionGradient}
                    >
                        <View style={styles.accordionHeader}>
                            <View style={styles.accordionTitleContainer}>
                                <ShimmerPlaceholder
                                    shimmerColors={ShimmerColors}
                                    style={styles.shimmerIcon}
                                />

                                <ShimmerPlaceholder
                                    shimmerColors={ShimmerColors}
                                    style={styles.shimmerTitle}
                                />

                                <ShimmerPlaceholder
                                    shimmerColors={ShimmerColors}
                                    style={styles.shimmerStatus}
                                />
                            </View>
                        </View>
                    </LinearGradient>

                    {/* Flex Content Shimmer */}
                    <View style={styles.flexItem}>
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerColors}
                            style={styles.shimmerFlexName}
                        />

                        <View style={styles.codeRow}>
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerLabel}
                            />
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerValue}
                            />
                        </View>

                        <View style={styles.codeRow}>
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerLabel}
                            />
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerValueLarge}
                            />
                        </View>

                        <View style={styles.codeRow}>
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerLabel}
                            />
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerValueXL}
                            />
                        </View>
                    </View>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.full_white,
        borderRadius: 15,
        paddingBottom: 8,
    },

    /* Accordion */
    accordionGradient: {
        borderRadius: 16,
        marginBottom: 6,
    },
    accordionHeader: {
        padding: 14,
    },
    accordionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    shimmerIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
        marginRight: 8,
    },
    shimmerTitle: {
        width: 120,
        height: 12,
        borderRadius: 4,
        marginRight: 8,
    },
    shimmerStatus: {
        width: 70,
        height: 18,
        borderRadius: 12,
    },

    /* Flex Content */
    flexItem: {
        paddingHorizontal: 12,
        paddingTop: 6,
        paddingBottom: 10,
    },
    shimmerFlexName: {
        width: '60%',
        height: 14,
        borderRadius: 4,
        marginBottom: 6,
    },
    codeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        gap: 6,
    },
    shimmerLabel: {
        width: 60,
        height: 12,
        borderRadius: 4,
    },
    shimmerValue: {
        width: 40,
        height: 12,
        borderRadius: 4,
    },
    shimmerValueLarge: {
        width: 80,
        height: 12,
        borderRadius: 4,
    },
    shimmerValueXL: {
        width: '70%',
        height: 12,
        borderRadius: 4,
    },
});


export default FlexMonitoringDealerDataShimmer;
