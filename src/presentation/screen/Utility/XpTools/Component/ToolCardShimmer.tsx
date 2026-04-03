import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Colors, ShimmerColors } from '../../../../theme/theme';
import CustomShimmerEffect from '../../../../components/CustomShimmerEffect';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const ToolCardShimmer = () => {
    return (
        <>
            <View style={styles.shimmerCard}>
                <ShimmerPlaceholder
                    style={styles.toolImageShimmer}
                    shimmerColors={ShimmerColors}
                />
                <View style={styles.shimmerContent}>
                    <ShimmerPlaceholder
                        style={styles.titleShimmer}
                        shimmerColors={ShimmerColors}
                    />
                    {[...Array(3)].map((_, index) => (
                        <View key={index} style={styles.uspShimmerRow}>
                            <ShimmerPlaceholder
                                style={styles.uspIconShimmer}
                                shimmerColors={ShimmerColors}
                            />
                            <ShimmerPlaceholder
                                style={styles.uspTextShimmer}
                                shimmerColors={ShimmerColors}
                            />
                        </View>
                    ))}
                </View>
            </View>
            <View style={{ marginTop: 40 }}>
                <CustomShimmerEffect
                    borderRadius={5}
                    height={200}
                    width={'100%'}
                    count={1}
                />
            </View>
        </>
    );
};

export default ToolCardShimmer;

const styles = StyleSheet.create({
    shimmerCard: {
        backgroundColor: Colors.full_white,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 16,
    },
    toolImageShimmer: {
        width: '100%',
        height: 250,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    shimmerContent: {
        padding: 12,
    },
    titleShimmer: {
        width: '60%',
        height: 16,
        borderRadius: 4,
        marginBottom: 10,
    },
    uspShimmerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },
    uspIconShimmer: {
        width: 18,
        height: 18,
        borderRadius: 9,
    },
    uspTextShimmer: {
        flex: 1,
        height: 12,
        borderRadius: 4,
    },
});
