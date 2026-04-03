import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';

const CreditStatusCardShimmer = () => {
    return (
        <View style={styles.wrapper}>
            <CustomCards style={styles.cardBox}>
                {/* Gradient Header Section */}
                <LinearGradient
                    style={styles.headerGradient}
                    colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                >
                    <View style={styles.headerSection}>
                        <View style={styles.dealerContainer}>
                            <View style={styles.iconBackground}>
                                <ShimmerPlaceholder
                                    LinearGradient={LinearGradient}
                                    shimmerColors={ShimmerHeaderColors}
                                    style={styles.iconShimmer}
                                />
                            </View>
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerHeaderColors}
                                style={styles.dealerNameShimmer}
                            />
                        </View>
                    </View>
                </LinearGradient>

                {/* Content Section */}
                <View style={styles.premiumCardContent}>
                    <View style={styles.gridRow}>
                        <View style={styles.gridCol}>
                            <View style={[styles.valueBox, styles.creditBox]}>
                                <ShimmerPlaceholder
                                    LinearGradient={LinearGradient}
                                    shimmerColors={ShimmerColors}
                                    style={styles.valueShimmer}
                                />
                                <ShimmerPlaceholder
                                    LinearGradient={LinearGradient}
                                    shimmerColors={ShimmerColors}
                                    style={styles.labelShimmer}
                                />
                            </View>
                        </View>
                        <View style={styles.gridCol}>
                            <View style={[styles.valueBox, styles.outstandingBox]}>
                                <ShimmerPlaceholder
                                    LinearGradient={LinearGradient}
                                    shimmerColors={ShimmerColors}
                                    style={styles.valueShimmer}
                                />
                                <ShimmerPlaceholder
                                    LinearGradient={LinearGradient}
                                    shimmerColors={ShimmerColors}
                                    style={styles.labelShimmer}
                                />
                            </View>
                        </View>
                    </View>
                    <View style={styles.arrowIconContainer} pointerEvents="none">
                        <View style={styles.arrowIconBackground}>
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerColors}
                                style={styles.arrowShimmer}
                            />
                        </View>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 16,
    },
    cardBox: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.primary_tints_bg_10,
        shadowColor: Colors.color_gray,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        marginBottom: 8,
    },
    headerGradient: {
        borderRadius: 8,
        marginBottom: 12,
    },
    headerSection: {
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    dealerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBackground: {
        backgroundColor: Colors.full_white + '20',
        borderRadius: 16,
        padding: 6,
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
        height: 32,
        width: 32,
    },
    iconShimmer: {
        width: 14,
        height: 14,
        borderRadius: 7,
    },
    dealerNameShimmer: {
        width: '70%',
        height: 16,
        borderRadius: 4,
        flex: 1,
    },
    premiumCardContent: {
        borderRadius: 12,
        backgroundColor: 'transparent',
        paddingVertical: 10,
        paddingHorizontal: 8,
        minHeight: 120,
        justifyContent: 'center',
    },
    gridRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    gridCol: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    valueBox: {
        width: '95%',
        aspectRatio: 1.7,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        marginHorizontal: 3,
        paddingVertical: 8,
        paddingHorizontal: 2,
        shadowColor: Colors.color_gray,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 2,
        borderWidth: 1.5,
        borderColor: Colors.primary_tints_bg_10,
        backgroundColor: 'rgba(255,255,255,0.7)',
    },
    creditBox: {
        backgroundColor: Colors.primary_shades_bg_5 + '15',
        borderColor: Colors.primary_shades_bg_5,
    },
    outstandingBox: {
        backgroundColor: Colors.GreenColor + '15',
        borderColor: Colors.GreenColor,
    },
    valueShimmer: {
        width: '80%',
        height: 16,
        borderRadius: 4,
        marginBottom: 4,
    },
    labelShimmer: {
        width: '60%',
        height: 10,
        borderRadius: 4,
    },
    arrowIconContainer: {
        position: 'absolute',
        right: 10,
        bottom: 10,
        zIndex: 2,
        shadowColor: Colors.primary_shades_bg_5,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.12,
        shadowRadius: 4,
    },
    arrowIconBackground: {
        backgroundColor: Colors.full_white,
        borderRadius: 18,
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    arrowShimmer: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
});

export default CreditStatusCardShimmer;

