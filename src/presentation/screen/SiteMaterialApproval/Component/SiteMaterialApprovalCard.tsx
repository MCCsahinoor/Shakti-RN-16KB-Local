import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import { GetSiteMappingDealerApprovalData } from '../../../../domain/entities/SiteMaterialApproval/GetSiteMappingDealerApprovalData';
import CustomButtons from '../../../components/AllInputs/CustomButtons';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
    item: GetSiteMappingDealerApprovalData;
    openActionSheet: (action: 'approve' | 'reject', item: GetSiteMappingDealerApprovalData) => void;
}

const SiteMaterialApprovalCard: React.FC<Props> = ({ item, openActionSheet }) => {
    const showActionButtons = item.ApproveYn?.toLowerCase() === 'pending';
    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'approved':
                return Colors.GreenColor;
            case 'rejected':
                return Colors.RedColor;
            case 'pending':
            default:
                return Colors.color_yellow || Colors.color_gray;
        }
    };

    return (
        <View style={styles.cardWrapper}>
            <CustomCards>
                <LinearGradient
                    style={styles.cardHeader}
                    colors={
                        [Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]
                    }>
                    <View style={styles.headerContent}>
                        <View style={styles.dealerInfo}>
                            <FontAwesome6 name="user" size={16} color={Colors.full_white} />
                            <Text style={styles.dealerName}>{item.SmCustomerName || 'N/A'}</Text>
                            <View style={[styles.statusBadge,]}>
                                <Text style={styles.statusText}></Text>
                            </View>
                        </View>
                        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.ApproveYn) }]}>
                            <Text style={styles.statusText}>{item.ApproveYn}</Text>
                        </View>
                    </View>
                </LinearGradient>
                <View style={styles.innerContainer}>
                    <View style={styles.infoRow}>
                        <Ionicons name="call-outline" size={16} color={Colors.primary_shades_bg_5} />
                        <Text style={styles.infoText}>{item.SmMobile}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="location-outline" size={16} color={Colors.primary_shades_bg_5} />
                        <Text style={styles.infoText}>{item.SmTown} - {item.SmPin}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="business-outline" size={16} color={Colors.primary_shades_bg_5} />
                        <Text style={styles.infoText}>{item.SmDepotName}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <FontAwesome6
                            name="weight-scale"
                            size={15}
                            color={Colors.primary_shades_bg_5}

                        />
                        <Text style={styles.infoText}>Lifting Value: {Number(item.SmvVal).toFixed(2)}</Text>
                    </View>
                    {showActionButtons && (
                        <View style={styles.actionButtonsContainer}>
                            <View style={styles.buttonWrapper}>

                                <View style={styles.buttonContainer}>
                                    <CustomButtons
                                        title="Reject"
                                        onPress={() => openActionSheet("reject", item)}
                                        isAPICall={false}
                                        disabled={false}
                                        radius={6}
                                        fontSize={12}
                                        paddingVertical={8}
                                        paddingHorizontal={12}
                                        type="Raised"
                                        bgColor={Colors.color_Soft_red}
                                        fontFamily={Fonts.PoppinsMedium}
                                    />
                                </View>
                                <View style={styles.buttonContainer}>
                                    <CustomButtons
                                        title="Approved"
                                        onPress={() => openActionSheet("approve", item)}
                                        isAPICall={false}
                                        disabled={false}
                                        radius={6}
                                        fontSize={12}
                                        paddingVertical={8}
                                        paddingHorizontal={12}
                                        type="Raised"
                                        bgColor={Colors.color_medium_green}
                                        fontFamily={Fonts.PoppinsMedium}
                                    />
                                </View>
                            </View>
                        </View>
                    )}
                </View>
            </CustomCards>
        </View>
    );
};

const styles = StyleSheet.create({
    cardWrapper: {
        // marginVertical: 8,
        // marginHorizontal: 8,
        marginBottom: 10
    },
    innerContainer: {
        padding: 14,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    customerName: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
        marginLeft: 8,
        flexShrink: 1,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    infoText: {
        fontSize: 13,
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsRegular,
        marginLeft: 10,
        flexShrink: 1,
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 15,
    },
    statusText: {
        fontSize: 10,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        textTransform: 'uppercase',
    },
    actionButtonsContainer: {
        marginTop: 12,
    },
    buttonWrapper: {
        flexDirection: 'row',
        gap: 8,
        width: '100%',
    },
    buttonContainer: {
        flex: 1,
    },
    fixedButton: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    cardHeader: {
        borderRadius: 12,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    dealerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 8,
    },

    dealerName: {
        color: Colors.full_white,
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        flexShrink: 1,
    },
    nextPageButton: {
        paddingLeft: 12,
    },
    nextIconBackground: {
        backgroundColor: Colors.primary_shades_bg_2,
        borderRadius: 20,
        padding: 6,
    },
});

export default SiteMaterialApprovalCard;
