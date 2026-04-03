import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import CustomCards from '../../../../components/CustomCards';
import { Colors } from '../../../../theme/theme';

const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

const SalesLoader = () => {
    return (
        <View style={styles.wrapper}>
            <CustomCards style={styles.container}>
                {/* Header Row */}
                <View style={styles.headerRow}>
                    <ShimmerPlaceholder
                        style={styles.headerColumn}
                        shimmerColors={['#b3c6e7', '#e3eaf6', '#b3c6e7']}
                    />
                    <ShimmerPlaceholder
                        style={styles.headerColumn}
                        shimmerColors={['#b3c6e7', '#e3eaf6', '#b3c6e7']}
                    />
                    <ShimmerPlaceholder
                        style={styles.headerColumn}
                        shimmerColors={['#b3c6e7', '#e3eaf6', '#b3c6e7']}
                    />
                    <ShimmerPlaceholder
                        style={styles.headerColumn}
                        shimmerColors={['#b3c6e7', '#e3eaf6', '#b3c6e7']}
                    />
                </View>
                {/* Transaction Rows */}
                {[1, 2].map((_, index) => (
                    <View key={index} style={styles.transactionRow}>
                        <ShimmerPlaceholder
                            style={styles.dateColumn}
                            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
                        />
                        <ShimmerPlaceholder
                            style={styles.numberColumn}
                            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
                        />
                        <ShimmerPlaceholder
                            style={styles.typeColumn}
                            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
                        />
                        <ShimmerPlaceholder
                            style={styles.amountColumn}
                            shimmerColors={['#dce0e5', '#f0f2f4', '#dce0e5']}
                        />
                    </View>
                ))}


            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        padding: 10,
    },
    container: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        padding: 0,
        elevation: 2,
        shadowColor: Colors.textColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    headerRow: {
        flexDirection: 'row',
        backgroundColor: '#2d5fa7',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    headerColumn: {
        flex: 1,
        height: 18,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    openingBalanceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.full_white,
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    openingBalanceLabel: {
        width: '50%',
        height: 20,
        borderRadius: 4,
    },
    openingBalanceAmount: {
        width: '40%',
        height: 20,
        borderRadius: 4,
        marginLeft: 'auto',
    },
    transactionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    dateColumn: {
        flex: 1,
        height: 16,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    numberColumn: {
        flex: 1,
        height: 16,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    typeColumn: {
        flex: 1,
        height: 16,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    amountColumn: {
        flex: 1,
        height: 16,
        borderRadius: 4,
        marginHorizontal: 2,
    },
    paginationBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        backgroundColor: '#eaf0fa',
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        marginTop: 8,
        gap: 12,
    },
    paginationShimmer: {
        width: 120,
        height: 18,
        borderRadius: 8,
    },
    paginationCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
    },
});

export default SalesLoader;
