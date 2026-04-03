import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const SiteMaterialApprovalShimmerCard = () => {
    const renderInfoRow = (key: number) => (
        <View key={key} style={styles.infoRow}>
            <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.icon}
            />
            <ShimmerPlaceholder
                LinearGradient={LinearGradient}
                shimmerColors={ShimmerColors}
                style={styles.textLine}
            />
        </View>
    );

    return (
        <View style={styles.cardWrapper}>
            <CustomCards>
                <LinearGradient
                    style={styles.cardHeader}
                    colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
                    <View style={styles.headerContent}>
                        <View style={styles.dealerInfo}>
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerHeaderColors}
                                style={styles.headerIcon}
                            />
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerHeaderColors}
                                style={styles.headerText}
                            />
                        </View>
                        <ShimmerPlaceholder
                            LinearGradient={LinearGradient}
                            shimmerColors={ShimmerHeaderColors}
                            style={styles.statusBadge}
                        />
                    </View>
                </LinearGradient>
                <View style={styles.innerContainer}>
                    {[...Array(5)].map((_, index) => renderInfoRow(index))}
                    <View style={styles.actionButtonsContainer}>
                        <View style={styles.buttonWrapper}>
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerColors}
                                style={styles.button}
                            />
                            <ShimmerPlaceholder
                                LinearGradient={LinearGradient}
                                shimmerColors={ShimmerColors}
                                style={styles.button}
                            />
                        </View>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        marginBottom: 10,
    },
    cardHeader: {
        borderRadius: 10,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    dealerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 8,
    },
    headerIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
    },
    headerText: {
        height: 14,
        borderRadius: 4,
        width: 150,
    },
    statusBadge: {
        width: 60,
        height: 16,
        borderRadius: 8,
    },
    innerContainer: {
        padding: 14,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    icon: {
        width: 16,
        height: 16,
        borderRadius: 8,
        marginRight: 10,
    },
    textLine: {
        height: 14,
        borderRadius: 4,
        flex: 1,
    },
    actionButtonsContainer: {
        marginTop: 12,
    },
    buttonWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
    },
    button: {
        height: 36,
        borderRadius: 6,
        flex: 1,
    },
});

export default SiteMaterialApprovalShimmerCard;
