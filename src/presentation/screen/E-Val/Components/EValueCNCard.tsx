import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import IonIcon from 'react-native-vector-icons/Ionicons';
import moment from 'moment';

import CustomCards from '../../../components/CustomCards';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import { Colors } from '../../../theme/theme';

interface EValueCNCardProps {
    CNListVrData: any[];
    navigation: any;
    rtlrInfo: any;
    styles: any;
    fromDate: string;
    toDate: string;
}

const EValueCNCard: React.FC<EValueCNCardProps> = ({
    CNListVrData,
    navigation,
    rtlrInfo,
    styles,
    fromDate,
    toDate,

}) => {
    const CNListVrListData = CNListVrData[0];
    useEffect(() => {
        console.log("hgdjagdhja", fromDate);

    }, [fromDate])


    return (
        <View style={styles.cardWrapper}>
            <View style={{ marginBottom: 10 }}>
                <CustomCards>
                    <TouchableOpacity
                        onPress={() =>
                            navigation.navigate('MainStack', {
                                screen: COMMON_APP_ROUTE_NAME.EValueCNDetails,
                                params: {
                                    cn_id: CNListVrListData.cn_id,
                                    orderItem: CNListVrData,
                                    rtlrInfo: rtlrInfo,
                                    fromDate: fromDate,
                                    toDate: toDate
                                },
                            })
                        }
                        activeOpacity={0.9}
                        style={{ padding: 0 }}
                    >
                        <View style={localStyles.row}>
                            <View style={localStyles.iconContainer}>
                                <FontAwesome5
                                    name="file-invoice-dollar"
                                    size={20}
                                    color={Colors.full_white}
                                />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={localStyles.docRefText}>
                                    {CNListVrListData.doc_ref_no || '--'}
                                </Text>
                                <View style={localStyles.dateRow}>
                                    <IonIcon
                                        name="calendar-outline"
                                        size={14}
                                        color={Colors.primary_shades_bg_2}
                                        style={{ marginRight: 4 }}
                                    />
                                    <Text style={localStyles.dateText}>
                                        {moment(CNListVrListData.doc_ref_no_dt).format('DD MMM YYYY')}
                                    </Text>
                                </View>
                                {/* <Text style={localStyles.amountText}>
                                ₹ {CNListVrListData.amt?.toFixed(2) || '0.00'}
                            </Text> */}
                            </View>
                            <IonIcon
                                name="arrow-redo-outline"
                                size={15}
                                color={Colors.primary_shades_bg_5}
                                style={{ marginLeft: 10 }}
                            />
                        </View>
                    </TouchableOpacity>
                </CustomCards>
            </View>
        </View>
    );
};

const localStyles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
    },
    iconContainer: {
        backgroundColor: Colors.primary_shades_bg_3,
        borderRadius: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    docRefText: {
        color: Colors.primary_shades_bg_5,
        fontWeight: 'bold',
        fontSize: 16,
        marginBottom: 2,
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    dateText: {
        color: Colors.primary_shades_bg_2,
        fontSize: 13,
    },
    amountText: {
        color: Colors.primary_shades_bg_2,
        fontSize: 14,
        fontWeight: '600',
        marginTop: 4,
    },
});

export default EValueCNCard;
