import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import IonIcon from 'react-native-vector-icons/Ionicons';
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from 'react-native-linear-gradient';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { COMMON_APP_ROUTE_NAME } from '../../../../routes/CommonAppRoutes';
interface CreditStatusCardProps {
    dealerCode: string;
    dealerName: string;
    creditLimit: string | number;
    outstanding: string | number;
    navigation: any;
    scheme: any;
}
const CreditStatusCard: React.FC<CreditStatusCardProps> = ({
    dealerCode,
    dealerName,
    creditLimit,
    outstanding,
    navigation,
    scheme,
}) => {
    const handleItemPress = () => {
        navigation.push('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.CreditStatusDetails,
            params: {
                scheme,
            },
        });
    };
    return (
        <View style={styles.wrapper}>
            <CustomCards style={styles.cardBox}>
                <TouchableOpacity
                    onPress={() => handleItemPress()}
                    activeOpacity={0.85}
                    style={styles.touchableCard}>
                    <LinearGradient
                        style={styles.headerGradient}
                        colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                    >
                        <View style={styles.headerSection}>
                            <View style={styles.dealerContainer}>
                                <View style={styles.iconBackground}>
                                    <Icon
                                        name="store"
                                        size={14}
                                        color={Colors.full_white}
                                        style={styles.dealerIcon}
                                    />
                                </View>
                                <Text style={styles.dealerName}>{dealerName}</Text>
                            </View>
                        </View>
                    </LinearGradient>
                    <View style={styles.premiumCardContent}>
                        <View style={styles.gridRow}>
                            <View style={styles.gridCol}>
                                <View style={[styles.valueBox, styles.creditBox]}>
                                    <View style={styles.valueRow}>
                                        <Icon
                                            name="rupee-sign"
                                            size={13}
                                            color={Colors.primary_shades_bg_5}
                                            style={styles.rupeeIcon}
                                        />
                                        <Text style={[styles.value, { color: Colors.primary_shades_bg_5 }]}>
                                            {' '}
                                            {formatIndianCurrency(creditLimit)}{' '}
                                        </Text>
                                    </View>
                                    <Text style={styles.label}>Credit Limit</Text>
                                </View>
                            </View>
                            <View style={styles.gridCol}>
                                <View style={[styles.valueBox, styles.outstandingBox]}>
                                    <View style={styles.valueRow}>
                                        <Icon
                                            name="rupee-sign"
                                            size={13}
                                            color={Colors.GreenColor}
                                            style={styles.rupeeIcon}
                                        />
                                        <Text style={[styles.value, { color: Colors.GreenColor }]}>
                                            {' '}
                                            {formatIndianCurrency(outstanding)}{' '}
                                        </Text>
                                    </View>
                                    <Text style={styles.label}>Outstanding</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.arrowIconContainer} pointerEvents="none">
                            <View style={styles.arrowIconBackground}>
                                <IonIcon
                                    name="create-sharp"
                                    size={24}
                                    color={Colors.primary_shades_bg_5}
                                    style={styles.arrowIcon}
                                />
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            </CustomCards>
        </View>
    );
};
export default CreditStatusCard;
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
    headerGradient: {
        borderRadius: 8,
        marginBottom: 12,
    },
    headerSection: {
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    dealerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBackground: {
        backgroundColor: Colors.full_white + '20',
        borderRadius: 16,
        padding: 6,
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
        height: 32,
        width: 32,
    },
    dealerIcon: {
        marginRight: 0,
        marginTop: 0,
        marginBottom: 0,
    },
    dealerName: {
        fontSize: 14,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsSemiBold,
        fontWeight: '600',
        flex: 1,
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
    creditBox: {
        backgroundColor: Colors.primary_shades_bg_5 + '15',
        borderColor: Colors.primary_shades_bg_5,
    },
    outstandingBox: {
        backgroundColor: Colors.GreenColor + '15',
        borderColor: Colors.GreenColor,
    },
    valueRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 0,
    },
    rupeeIcon: {
        marginRight: 2,
        marginTop: 1,
    },
    value: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.primary_shades_bg_5,
        fontFamily: Fonts.PoppinsMedium,
        marginBottom: 0,
    },
    label: {
        fontSize: 9,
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
