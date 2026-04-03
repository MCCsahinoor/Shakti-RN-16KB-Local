import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CustomCards from '../../../../components/CustomCards';
import IonIcon from 'react-native-vector-icons/Ionicons';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { XpLeadDashboardResponse } from '../../../../../domain/entities/XpLeadEntry/XpLeadDashboard.entities';

const DashboardCard = ({
    items,
    onPress
}: {
    items: XpLeadDashboardResponse[];
    onPress: () => void;
}) => {
    // Color cycle for boxes
    const boxColors = [
        { color: Colors.primary_shades_bg_5, style: styles.totalBox },
        { color: Colors.GreenColor, style: styles.invoiceBox },
        { color: Colors.color_yellow, style: styles.bergerBox },
        { color: Colors.color_purple, style: styles.selfBox },
    ];

    const renderBox = (
        item: XpLeadDashboardResponse,
        index: number,
        wrapInGridCol: boolean = true
    ) => {
        const colorConfig = boxColors[index % boxColors.length];
        const header = item?.Header ?? '';
        const value = item?.Value ?? 0;

        const boxContent = (
            <View style={[styles.valueBox, colorConfig.style]}>
                <Text style={[styles.value, { color: colorConfig.color }]}>
                    {typeof value === 'number' ? formatIndianCurrency(value) : String(value)}
                </Text>
                <Text style={styles.label}>{header}</Text>
            </View>
        );

        if (wrapInGridCol) {
            return (
                <View key={index} style={styles.gridCol}>
                    {boxContent}
                </View>
            );
        }

        return <View key={index}>{boxContent}</View>;
    };

    // Group items into rows of 2
    const renderRows = () => {
        const rows = [];
        for (let i = 0; i < items.length; i += 2) {
            const pair = items.slice(i, i + 2);

            if (pair.length === 2) {
                // Full row with 2 items
                rows.push(
                    <View key={i} style={styles.gridRow}>
                        {pair.map((item, idx) => renderBox(item, i + idx, true))}
                    </View>
                );
            } else {
                // Last row with 1 item (centered)
                rows.push(
                    <View key={i} style={styles.singleRow}>
                        <View style={styles.singleBoxContainer}>
                            {renderBox(pair[0], i, false)}
                        </View>
                    </View>
                );
            }
        }
        return rows;
    };

    if (!items || items.length === 0) {
        return null;
    }

    return (
        <View style={styles.wrapper}>
            <CustomCards style={styles.cardBox}>
                <TouchableOpacity
                    onPress={onPress}
                    activeOpacity={0.85}
                    style={styles.touchableCard}>
                    <View style={styles.premiumCardContent}>
                        {renderRows()}
                    </View>
                </TouchableOpacity>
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
    touchableCard: {
        borderRadius: 12,
        overflow: 'hidden',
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
    singleRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 0,
    },
    singleBoxContainer: {
        width: '48%',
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
    totalBox: {
        backgroundColor: Colors.primary_shades_bg_5 + '15',
        borderColor: Colors.primary_shades_bg_5,
    },
    invoiceBox: {
        backgroundColor: Colors.GreenColor + '15',
        borderColor: Colors.GreenColor,
    },
    bergerBox: {
        backgroundColor: Colors.color_yellow + '15',
        borderColor: Colors.color_yellow,
    },
    selfBox: {
        backgroundColor: Colors.color_purple + '15',
        borderColor: Colors.color_purple,
    },
    value: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: Fonts.PoppinsMedium,
        marginBottom: 6,
        textAlign: 'center',
    },
    label: {
        fontSize: 10,
        color: Colors.textColor,
        opacity: 0.9,
        marginTop: 4,
        textAlign: 'center',
        fontFamily: Fonts.PoppinsRegular,
        fontWeight: '400',
        letterSpacing: 0.1,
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
    arrowIcon: {},
});

export default DashboardCard;
