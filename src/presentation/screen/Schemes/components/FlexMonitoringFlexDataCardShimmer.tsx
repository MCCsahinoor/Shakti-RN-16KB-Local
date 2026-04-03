import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, Fonts, ShimmerColors } from '../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const FlexMonitoringFlexDataCardShimmer = ({ count = 2 }: { count?: number }) => {
    return (
        <>
            {Array.from({ length: count }).map((_, index) => (
                <View key={index} style={styles.wrapper}>
                    {/* Card */}
                    <View style={styles.card}>
                        {/* Image */}
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerColors}
                            style={styles.shimmerImage}
                        />

                        {/* Content */}
                        <View style={styles.content}>
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerAddressLine1}
                            />
                            <ShimmerPlaceholder
                                shimmerColors={ShimmerColors}
                                style={styles.shimmerAddressLine2}
                            />
                        </View>
                    </View>

                    {/* Corner Eye Icon */}
                    <View style={styles.cornerIconBottomLeft}>
                        <ShimmerPlaceholder
                            shimmerColors={ShimmerColors}
                            style={styles.shimmerEye}
                        />
                    </View>
                </View>
            ))}
        </>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        position: 'relative',
        marginBottom: 12,
    },

    card: {
        flexDirection: 'row',
        backgroundColor: Colors.full_white,
        borderRadius: 10,
        padding: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },

    shimmerImage: {
        width: 70,
        height: 70,
        borderRadius: 8,
    },

    content: {
        flex: 1,
        marginLeft: 10,
        justifyContent: 'center',
    },

    shimmerAddressLine1: {
        width: '90%',
        height: 12,
        borderRadius: 4,
        marginBottom: 6,
    },

    shimmerAddressLine2: {
        width: '70%',
        height: 12,
        borderRadius: 4,
    },

    cornerIconBottomLeft: {
        position: 'absolute',
        top: 0,
        left: 4,
        backgroundColor: 'rgba(255,255,255,0.85)',
        borderRadius: 14,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg,
        elevation: 2,
    },

    shimmerEye: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
});


export default FlexMonitoringFlexDataCardShimmer;
