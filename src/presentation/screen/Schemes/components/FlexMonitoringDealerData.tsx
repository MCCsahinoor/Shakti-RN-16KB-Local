import { StyleSheet, Text, View } from "react-native";
import { Colors, Fonts } from "../../../theme/theme";
import Icon from 'react-native-vector-icons/FontAwesome5';
import LinearGradient from "react-native-linear-gradient";
import { useEffect } from "react";

interface Props {
    data: any[];
}

const FlexMonitoringDealerData = ({ data }: Props) => {
    const getStatusColor = (status: string) => {
        switch (status?.toUpperCase()) {
            case 'COMPLETED':
                return Colors.color_medium_green;
            case 'PENDING':
                return Colors.color_yellow;
            case 'REJECTED':
                return Colors.color_red;
            default:
                return Colors.color_dark_gray;
        }
    };

    useEffect(() => {
        console.log("data", data);

    }, [data])


    return (
        <View style={styles.container}>
            <View>
                {data.map((item, index) => (
                    <>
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
                                    <Text style={styles.accordionTitle}>{item.scheme_name || '--'}</Text>
                                    <View style={styles.statusBadge}>
                                        <Text
                                            style={[
                                                styles.status,
                                                { color: getStatusColor(item.status) },
                                            ]}
                                        >
                                            {item.status || '--'}
                                        </Text>
                                    </View>
                                </View>

                            </View>
                        </LinearGradient>

                        <View
                            key={index}
                            style={styles.flexItem}
                        >
                            <Text style={styles.flexName}>{item.flex_name}</Text>
                            <View style={styles.codeRow}>
                                <Text style={styles.flexCode}>Quantity: </Text>
                                <Text style={styles.flexCodevalue}>{item.flex_qty || '--'}</Text>
                            </View>

                            {item.redeem_date && (
                                <View style={styles.codeRow}>
                                    <Text style={styles.flexCode}>Redeem Date: </Text>
                                    <Text style={styles.flexCodevalue}>{item.redeem_date || '--'}</Text>
                                </View>
                            )}
                            <View style={{ display: 'flex', flexDirection: 'row' }}>
                                <Text style={styles.flexCode}>Remarks: </Text>
                                <Text style={styles.flexCodevalue}>{item.remarks || '--'}</Text>
                            </View>
                        </View>

                    </>
                ))}
            </View>
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.full_white,
        borderRadius: 15,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    flexItem: {
        position: 'relative',
        paddingHorizontal: 12,
        paddingTop: 5,
        paddingBottom: 10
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
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 16,
        backgroundColor: Colors.full_white,
    },
    status: {
        fontSize: 10,
        textTransform: 'uppercase',
        fontFamily: Fonts.PoppinsBold,
        lineHeight: 18,
        letterSpacing: 0.1
    },


});

export default FlexMonitoringDealerData;
