import React from 'react';
import { StyleSheet, View } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, ShimmerColors, ShimmerHeaderColors } from '../../../../theme/theme';

const UrbanOrderShimmerCard = () => {
    const renderRow = (key: number) => (
        <View key={key} style={styles.textRow}>
            <ShimmerPlaceholder LinearGradient={LinearGradient} style={styles.icon} shimmerColors={ShimmerColors} />
            <ShimmerPlaceholder LinearGradient={LinearGradient} style={styles.label} shimmerColors={ShimmerColors} />
            <ShimmerPlaceholder LinearGradient={LinearGradient} style={styles.value} shimmerColors={ShimmerColors} />
        </View>
    );

    return (
        <View style={styles.card}>
            <LinearGradient
                colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <ShimmerPlaceholder style={styles.headerIcon} shimmerColors={ShimmerHeaderColors} />
                    <ShimmerPlaceholder style={styles.headerText} shimmerColors={ShimmerHeaderColors} />
                    <ShimmerPlaceholder style={styles.statusBadge} shimmerColors={ShimmerHeaderColors} />
                </View>
            </LinearGradient>

            <View style={styles.body}>
                {[...Array(6)].map((_, i) => renderRow(i))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 8,
        marginBottom: 12,
        backgroundColor: Colors.full_white,
        elevation: 1,
        overflow: 'hidden',
    },
    header: {
        height: 48,
        justifyContent: 'center',
        borderRadius: 8,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    headerIcon: {
        width: 16,
        height: 16,
        borderRadius: 8,
        marginRight: 8,
    },
    headerText: {
        flex: 1,
        height: 14,
        borderRadius: 4,
        marginRight: 12,
    },
    statusBadge: {
        width: 60,
        height: 16,
        borderRadius: 8,
    },
    body: {
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    textRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    icon: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 6,
    },
    label: {
        width: 90,
        height: 20,
        borderRadius: 4,
        marginRight: 10,
    },
    value: {
        flex: 1,
        height: 20,
        borderRadius: 4,
    },
});

export default UrbanOrderShimmerCard;
