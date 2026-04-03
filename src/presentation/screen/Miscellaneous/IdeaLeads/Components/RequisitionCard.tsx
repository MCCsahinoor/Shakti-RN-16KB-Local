import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import { IGetLeadMaterialListData } from '../../../../../domain/entities/IdeaLeads/GetLeadMaterialListData.entities';
import IonIcon from 'react-native-vector-icons/Ionicons';

interface RequisitionCardProps {
    item: IGetLeadMaterialListData;
    index: number;
    goToDetails: () => void;
}

const RequisitionCard: React.FC<RequisitionCardProps> = ({ item, index, goToDetails }) => {
    const getStatusText = (aprv_yn: string) => {
        switch (aprv_yn?.toUpperCase()) {
            case 'P':
                return 'Pending';
            case 'R':
                return 'Rejected';
            case 'A':
                return 'Approved';
            default:
                return 'Unknown';
        }
    };

    const getStatusColor = (aprv_yn: string) => {
        switch (aprv_yn?.toUpperCase()) {
            case 'P':
                return Colors.yellowColor;
            case 'R':
                return Colors.RedColor;
            case 'A':
                return Colors.GreenColor;
            default:
                return Colors.color_dark_gray;
        }
    };

    return (
        <Pressable onPress={goToDetails} style={styles.container}>
            <CustomCards>
                {/* Header Grid */}
                <View style={styles.headerGrid}>
                    <View style={styles.headerRow}>
                        <View style={styles.titleColumn}>
                            <Text style={styles.requisitionTitle}>
                                Requisition - {index + 1}
                            </Text>
                        </View>
                        <View style={styles.valueColumn}>
                            <Text style={styles.totalValue}>
                                ₹{item.total_value || '0'}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Content List */}
                <View style={styles.contentList}>
                    <View style={styles.listItem}>
                        <Text style={styles.listLabel}>
                            {item.created_date || 'N/A'}
                            <Text style={[styles.statusText, { color: getStatusColor(item.aprv_yn) }]}>
                                {' '}{' '}({getStatusText(item.aprv_yn)})
                            </Text>
                        </Text>
                    </View>
                    <IonIcon
                        name="arrow-redo-outline"
                        size={20}
                        color={Colors.color_gray}
                    />
                </View>
            </CustomCards>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    headerGrid: {
        backgroundColor: Colors.primary_shades_bg_3,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        padding: 10,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    titleColumn: {
        flex: 2,
    },
    valueColumn: {
        flex: 1,
        alignItems: 'flex-end',
    },
    requisitionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
    },
    totalValue: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsBold,
    },
    contentList: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    listItem: {
        paddingVertical: 8,
    },
    listLabel: {
        fontSize: 13,
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsRegular,
        lineHeight: 18,
    },
    statusText: {
        fontWeight: '600',
        fontFamily: Fonts.PoppinsMedium,
    },
});

export default RequisitionCard; 