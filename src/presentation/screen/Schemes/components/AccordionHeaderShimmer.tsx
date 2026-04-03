import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../theme/theme';


const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const AccordionHeaderShimmer = () => {
    return (
        <LinearGradient
            colors={[
                Colors.primary_shades_bg_3,
                Colors.primary_shades_bg_5,
            ]}
            style={styles.accordionGradient}
        >
            <View style={styles.accordionHeader}>
                {/* Left Section */}
                <View style={styles.accordionTitleContainer}>
                    {/* Icon */}
                    <ShimmerPlaceholder
                        shimmerColors={ShimmerColors}
                        style={styles.shimmerIcon}
                    />

                    {/* Title */}
                    <ShimmerPlaceholder
                        shimmerColors={ShimmerColors}
                        style={styles.shimmerTitle}
                    />

                    {/* Divider */}
                    <View style={styles.verticalBar} />

                    {/* Flex Count */}
                    <ShimmerPlaceholder
                        shimmerColors={ShimmerColors}
                        style={styles.shimmerCount}
                    />
                </View>

                {/* Arrow */}
                <View style={styles.accordionArrowContainer}>
                    <ShimmerPlaceholder
                        shimmerColors={ShimmerColors}
                        style={styles.shimmerArrow}
                    />
                </View>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    accordionGradient: {
        borderRadius: 16,
        marginBottom: 12,
    },
    accordionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
    },
    accordionTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },

    /* Shimmer Parts */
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
    },
    shimmerCount: {
        width: 55,
        height: 10,
        borderRadius: 4,
        marginLeft: 6,
    },
    shimmerArrow: {
        width: 14,
        height: 14,
        borderRadius: 7,
    },

    verticalBar: {
        width: 1,
        height: 12,
        backgroundColor: Colors.full_white + '40',
        marginHorizontal: 6,
    },

    accordionArrowContainer: {
        backgroundColor: Colors.full_white + '20',
        borderRadius: 20,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
});


export default AccordionHeaderShimmer;
