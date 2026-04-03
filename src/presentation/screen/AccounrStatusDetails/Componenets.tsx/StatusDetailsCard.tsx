import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import { GroupedACSummary } from '../../../../domain/entities/Dashboard/SubDlrAccountStatus.entities';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface StatusDetailsCardProps {
    item: GroupedACSummary;
    navigation: any;
}

const StatusDetailsCard: React.FC<StatusDetailsCardProps> = ({ item, navigation }) => {
    return (
        <View style={{ marginBottom: 10 }}>
            <CustomCards>
                <LinearGradient style={{ borderRadius: 8 }} colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>
                    <View style={styles.headerContainer}>
                        <View style={styles.periodContainer}>
                            <Text style={styles.periodText}>{item.RTLR_NAME}</Text>
                        </View>
                    </View>
                </LinearGradient>
                <View style={styles.contentContainer}>
                    <View style={styles.statusRow}>
                        <Ionicons name={item.LOCK_ICON} size={20} color={item.COLOR} style={{ marginTop: -5 }} />
                        <Text style={{ ...styles.label, fontSize: 14, lineHeight: 20 }}> Account Status: </Text>
                        <Text style={[styles.statusText, { color: item.COLOR }]}>{(item.ACCOUNT_STATUS).toUpperCase()}</Text>
                    </View>
                    <View style={styles.detailsRow}>
                        <View style={styles.detailColumn}>
                            <Text style={styles.label}>Cr. Limit</Text>
                            <Text style={styles.value}>{Number(item.CREDIT).toFixed(2)} L</Text>
                        </View>
                        <View style={styles.detailColumn}>
                            <Text style={styles.label}>OS</Text>
                            <Text style={[styles.value]}>{Number(item.OS).toFixed(2)} L</Text>
                        </View>
                        <View style={styles.detailColumn}>
                            <Text style={styles.label}>Balance</Text>
                            <Text style={[styles.value]}>{Number(item.BALANCE).toFixed(2)} L</Text>
                        </View>
                    </View>
                </View>
            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 5,
        paddingHorizontal: 10,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        alignItems: 'center',
    },
    periodContainer: {
        flex: 1,
    },
    periodText: {
        fontSize: 14,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        fontWeight: '500',
        lineHeight: 20,
    },
    contentContainer: {
        padding: 16,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
        marginBottom: 8,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    detailColumn: {
        flex: 1,
        alignItems: 'center',
    },
    label: {
        fontSize: 12,
        color: Colors.color_dark_gray,
        fontFamily: Fonts.PoppinsRegular,
        lineHeight: 22,
    },
    value: {
        fontSize: 16,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.dark_black,
    },
    statusText: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsSemiBold,
        lineHeight: 22,
    },
});

export default StatusDetailsCard;
