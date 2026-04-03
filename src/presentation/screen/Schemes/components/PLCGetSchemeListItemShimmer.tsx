import React from 'react';
import { StyleSheet, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

interface Props {
    isIconVisible?: boolean;
}

const PLCGetSchemeListItemShimmer = ({ isIconVisible = false }: Props) => {
    return (
        <View style={styles.schemeCard}>
            <LinearGradient
                style={styles.gradientContainer}
                colors={[Colors.primary_shades_bg_2, Colors.primary_shades_bg_4]}>
                <View style={styles.headerContent}>
                    <View style={styles.schemeTitleRow}>
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerHeaderColors}
                            style={styles.schemeIcon}
                        />
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerHeaderColors}
                            style={styles.schemeName}
                        />
                    </View>
                    {isIconVisible && (
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerHeaderColors}
                            style={styles.nextIcon}
                        />
                    )}
                </View>
            </LinearGradient>

            <View style={styles.cardBody}>
                <View style={styles.infoSection}>
                    <View style={styles.infoRow}>
                        <ShimmerPlaceholder style={styles.iconContainer} shimmerColors={ShimmerColors} />
                        <View style={styles.infoContent}>
                            <ShimmerPlaceholder style={styles.infoLabel} shimmerColors={ShimmerColors} />
                            <ShimmerPlaceholder style={styles.infoValue} shimmerColors={ShimmerColors} />
                        </View>
                    </View>
                    <View style={styles.infoRow}>
                        <ShimmerPlaceholder style={styles.iconContainer} shimmerColors={ShimmerColors} />
                        <View style={styles.infoContent}>
                            <ShimmerPlaceholder style={styles.infoLabel} shimmerColors={ShimmerColors} />
                            <ShimmerPlaceholder style={[styles.infoValue, { width: '60%' }]} shimmerColors={ShimmerColors} />
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    schemeCard: {
        borderRadius: 12,
        marginBottom: 12,
        marginHorizontal: 2,
        elevation: 6,
        shadowColor: Colors.primary_shades_bg_5,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        overflow: 'hidden',
        backgroundColor: Colors.full_white,
    },
    gradientContainer: {
        borderRadius: 10,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    schemeTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    schemeIcon: {
        width: 20,
        height: 20,
        borderRadius: 10,
    },
    schemeName: {
        height: 14,
        width: '70%',
        borderRadius: 4,
        flex: 1,
    },
    nextIcon: {
        width: 25,
        height: 25,
        borderRadius: 14,
    },
    cardBody: {
        padding: 14,
        backgroundColor: Colors.full_white,
    },
    infoSection: {
        gap: 12,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    iconContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
    infoContent: {
        flex: 1,
        gap: 1,
    },
    infoLabel: {
        width: 60,
        height: 10,
        borderRadius: 2,
    },
    infoValue: {
        width: '70%',
        height: 12,
        borderRadius: 2,
    },
});

export default PLCGetSchemeListItemShimmer;
