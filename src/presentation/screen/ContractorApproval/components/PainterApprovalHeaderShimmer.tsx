import React from 'react';
import { View, StyleSheet } from 'react-native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { ShimmerColors, Colors, ShimmerHeaderColors } from '../../../theme/theme';

const PainterApprovalHeaderShimmer = () => {
    return (
        <View style={styles.headerRow}>
            <ShimmerPlaceholder
                style={[styles.headerCol, { flex: 2, marginRight: 40 }]}
                shimmerColors={ShimmerHeaderColors}
                LinearGradient={LinearGradient}
            />
            <ShimmerPlaceholder
                style={[styles.headerCol, { flex: 2, marginRight: 40 }]}
                shimmerColors={ShimmerHeaderColors}
                LinearGradient={LinearGradient}
            />
            <ShimmerPlaceholder
                style={[styles.headerCol, { flex: 2, }]}
                shimmerColors={ShimmerHeaderColors}
                LinearGradient={LinearGradient}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: Colors.primary_shades_bg_6, // ✅ match actual header color
        padding: 10,
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        // marginBottom: 10,
        marginTop: 10
    },
    headerCol: {
        height: 16,
        borderRadius: 4,
    },
});

export default PainterApprovalHeaderShimmer;
