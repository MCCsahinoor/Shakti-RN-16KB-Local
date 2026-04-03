import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { useState } from "react";
import { FlexMonitoringDealerFlexListDataProps } from "../../../../domain/entities/Schemes/FlexMonitoring/FlexMonitoringDealerFlexListData"; // Adjust if needed
import { Colors, Fonts } from "../../../theme/theme";
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from "react-native-linear-gradient";
import LottieView from 'lottie-react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { FlexMonitoringDealerFlexDtlsDataProps } from "../../../../domain/entities/Schemes/FlexMonitoring/FlexMonitoringDealerFlexDtlsData";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";

interface FlexMonitoringDealerListCardProps {
    scheme: {
        scheme_name: string;
        scheme_code: string;
        depot_code: string;
        depot_name: string;
        dealer_code: string;
        dealer_name: string;
        dlr_tel_no: string;
        flexes: FlexMonitoringDealerFlexListDataProps[];
    };
    navigation: any;
}

const FlexMonitoringDealerListCard = ({ scheme, navigation }: FlexMonitoringDealerListCardProps) => {
    const [expanded, setExpanded] = useState(false);
    const getStatusColor = (status: string) => {
        switch (status.toUpperCase()) {
            case 'PENDING':
                return Colors.color_yellow;
            case 'PROGRESSING':
                return Colors.color_yellow;
            case 'REJECTED':
                return Colors.color_red;
            case 'COMPLETED':
                return Colors.color_medium_green;
            default:
                return Colors.color_dark_gray;
        }
    };
    const getStatusBgColor = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'PENDING':
                return Colors.color_yellow + 20;
            case 'PROGRESSING':
                return Colors.color_yellow + 40;
            case 'REJECTED':
                return Colors.color_red + 40;
            case 'COMPLETED':
                return Colors.color_medium_green + 20;
            default:
                return Colors.primary_tints_bg_10;
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={() => setExpanded(!expanded)}
            >
                <LinearGradient
                    style={styles.accordionGradient}
                    colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}>

                    <View style={styles.accordionHeader}>

                        <View style={styles.accordionTitleContainer}>
                            <Icon
                                name="layer-group"
                                size={16}
                                color={Colors.full_white}
                                style={styles.accordionIcon}
                            />
                            <Text style={styles.accordionTitle}>{scheme.scheme_name}</Text>
                            <View style={styles.verticalBar} />
                            <Text style={styles.accordionCount}>{scheme.flexes.length} Flexes</Text>
                        </View>
                        <View style={styles.accordionActionContainer}>
                            <View style={styles.accordionArrowContainer}>
                                <Icon
                                    name={expanded ? 'chevron-up' : 'chevron-down'}
                                    size={18}
                                    color={Colors.full_white}
                                />
                            </View>
                        </View>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
            {expanded && (
                <View style={styles.accordionBody}>
                    {scheme.flexes.map((flex, index) => {
                        return (
                            <View key={index} style={[styles.flexItem, index === scheme.flexes.length - 1 ? styles.noBorder : null]}>
                                <View style={styles.textContainer}>
                                    <View style={styles.flexNameContainer}>
                                        <Text style={styles.flexName}>{flex.flex_name}</Text>
                                        <View style={styles.statuscontainer}>
                                            <View style={[styles.statusBadge, { backgroundColor: getStatusBgColor(flex.status) }]}>
                                                <Text style={[styles.status, { color: getStatusColor(flex.status) }]}>
                                                    {flex.status || '--'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={styles.codeRow}>
                                        <Text style={styles.flexCode}>Quantity: </Text>
                                        <Text style={styles.flexCodevalue}>{flex.flex_qty}</Text>
                                    </View>
                                    {flex.redeem_date &&
                                        <View style={styles.codeRow}>
                                            <Text style={styles.flexCode}>Redeem Date: </Text>
                                            <Text style={styles.flexCodevalue}>{flex.redeem_date}</Text>
                                        </View>
                                    }
                                </View>
                                <TouchableOpacity
                                    onPress={() =>
                                        navigation.navigate('MainStack', {
                                            screen: COMMON_APP_ROUTE_NAME.FlexMonitoringDtls,
                                            params: {
                                                depotCode: flex.depot_code,
                                                schemeCode: flex.scheme_code,
                                                flexCode: flex.flex_code,
                                            },
                                        })
                                    }
                                >
                                    <View style={styles.arrowContainer}>
                                        <FontAwesome5 name="arrow-right" size={10} color={Colors.darkBlue} style={styles.dateArrow} />
                                    </View>
                                </TouchableOpacity>

                            </View>
                        );
                    })}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.full_white,
        borderRadius: 15,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        backgroundColor: Colors.color_gray,
    },
    title: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 16,
        color: Colors.dark_black,
    },
    subtitle: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.color_gray,
        marginTop: 4,
    },
    toggle: {
        fontSize: 20,
        color: Colors.primary_shades_bg,
        marginTop: -10,
        marginRight: 20
    },
    accordionBody: {
        backgroundColor: Colors.full_white,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        paddingHorizontal: 12,
        paddingVertical: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    flexItem: {
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.color_gray,
        position: 'relative',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', 
    },
    noBorder: {
        borderBottomWidth: 0,
        paddingBottom: 0,
        marginBottom: 0,
    },
    textContainer: {
        width: '92%', 
    },
    flexName: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 14,
        color: Colors.secondary_shades_bg,
    },
    codeRow: {
        flexDirection: 'row',
    },
    flexCode: {
        fontFamily: Fonts.PoppinsSemiBold,
        fontSize: 12,
        color: Colors.color_dark_gray,
    },
    flexCodevalue: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.color_gray,
    },
    flexDetails: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.color_gray,
    },
    accordionArrowContainer: {
        backgroundColor: Colors.full_white + '20',
        borderRadius: 20,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    accordionGradient: {
        borderRadius: 16,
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
    accordionIcon: {
        marginRight: 8,
    },
    accordionTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        flex: 1,
    },
    accordionActionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    accordionCount: {
        fontSize: 10,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        opacity: 0.9,
        marginRight: 5
    },
    verticalBar: {
        width: 1,
        height: 24,
        backgroundColor: '#fff',
        opacity: 0.5,
        marginHorizontal: 12,
        alignSelf: 'center',
    }, 
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 2.5,
        borderRadius: 15,
        backgroundColor: Colors.primary_tints_bg_8,
    },
    status: {
        fontSize: 10,
        textTransform: 'uppercase',
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 14,
    },
    dateArrow: {
        marginHorizontal: 8,
        opacity: 0.8,
    }, 
    arrowContainer: {
        backgroundColor: Colors.primary_tints_bg_10,
        borderRadius: 100,
        width: 25,
        height: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statuscontainer: {},
    flexNameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        position: 'relative', 
    }
});

export default FlexMonitoringDealerListCard;
