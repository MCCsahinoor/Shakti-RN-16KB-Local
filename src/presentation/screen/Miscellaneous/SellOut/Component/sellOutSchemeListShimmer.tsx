import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SelloutSchemeListShimmer = () => {
    return (
        <View style={styles.compactContainer}>
            <View style={styles.compactCard}>
                <View style={styles.compactRow}>
                    <View style={styles.compactContent}>
                        {/* Title shimmer */}
                        <ShimmerPlaceholder
                            style={styles.titleShimmer}
                            shimmerColors={ShimmerColors}
                        />

                        {/* Code and Date Row */}
                        <View style={styles.codeDateRow}>
                            <ShimmerPlaceholder
                                style={styles.codeChipShimmer}
                                shimmerColors={ShimmerColors}
                            />
                            <View style={styles.spacer} />
                            <View style={styles.dateContainer}>
                                <ShimmerPlaceholder
                                    style={styles.calendarIconShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                                <ShimmerPlaceholder
                                    style={styles.dateTextShimmer}
                                    shimmerColors={ShimmerColors}
                                />
                            </View>
                        </View>
                    </View>

                    {/* Download button shimmer */}
                    <ShimmerPlaceholder
                        style={styles.downloadButtonShimmer}
                        shimmerColors={ShimmerColors}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    compactContainer: {
        marginVertical: 6,
    },
    compactCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        shadowColor: Colors.color_gray,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
        borderWidth: 1,
        borderColor: Colors.primary_tints_bg_8,
        overflow: 'hidden',
    },
    compactRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 12,
    },
    compactContent: {
        flex: 1,
        marginRight: 12,
    },
    titleShimmer: {
        width: '85%',
        height: 16,
        borderRadius: 4,
        marginBottom: 8,
    },
    codeDateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    codeChipShimmer: {
        width: 60,
        height: 20,
        borderRadius: 8,
    },
    spacer: {
        flex: 1,
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    calendarIconShimmer: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginRight: 5,
    },
    dateTextShimmer: {
        width: 50,
        height: 14,
        borderRadius: 3,
    },
    downloadButtonShimmer: {
        width: 38,
        height: 38,
        borderRadius: 10,
    },
});

export default SelloutSchemeListShimmer;
