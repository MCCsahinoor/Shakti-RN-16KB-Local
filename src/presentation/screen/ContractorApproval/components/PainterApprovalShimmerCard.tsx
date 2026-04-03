import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';

const PainterApprovalShimmerCard = () => {
    return (
        <View style={styles.cardWrapper}>
            <CustomCards>
                <View style={styles.cardContent}>
                    {/* Info Section */}
                    <View style={styles.infoSection}>
                        <ShimmerPlaceholder
                            LinearGradient={LinearGradient}
                            shimmerColors={ShimmerColors}
                            style={styles.nameShimmer}
                        />
                        <View style={styles.row}>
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
                        <View style={styles.row}>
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
                    </View>

                    {/* Point Section */}
                    <View style={styles.pointSection}>
                        <ShimmerPlaceholder
                            LinearGradient={LinearGradient}
                            shimmerColors={ShimmerColors}
                            style={styles.pointShimmer}
                        />
                    </View>

                    {/* Action Section */}
                    <View style={styles.actionSection}>
                        <ShimmerPlaceholder
                            LinearGradient={LinearGradient}
                            shimmerColors={ShimmerColors}
                            style={styles.actionBtn}
                        />
                        <ShimmerPlaceholder
                            LinearGradient={LinearGradient}
                            shimmerColors={ShimmerColors}
                            style={styles.actionBtn}
                        />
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
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10,
        alignItems: 'center',
    },
    infoSection: {
        flex: 3,
        marginRight: 10,
    },
    nameShimmer: {
        height: 16,
        width: '70%',
        borderRadius: 4,
        marginBottom: 6,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    icon: {
        width: 13,
        height: 13,
        borderRadius: 6.5,
        marginRight: 6,
    },
    textLine: {
        height: 12,
        width: '60%',
        borderRadius: 4,
    },
    pointSection: {
        flex: 1.2,
        alignItems: 'center',
        marginRight: 20,
    },
    pointShimmer: {
        width: 40,
        height: 20,
        borderRadius: 4,
    },
    actionSection: {
        flex: 2,
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8,
    },
    actionBtn: {
        width: 80,
        height: 25,
        borderRadius: 6,
    },
});

export default PainterApprovalShimmerCard;
