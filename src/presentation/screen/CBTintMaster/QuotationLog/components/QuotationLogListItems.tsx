import React from 'react';
import { View, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { QuotationLog } from '../../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLog.entities';
import CustomCards from '../../../../components/CustomCards';
import { Colors, Fonts } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface LogListItemProps {
    items: QuotationLog;
    navigation: any;
    selectedItem: (item: QuotationLog) => void;
    isLoading: boolean;
}

export const LogListItem = ({ items, navigation, selectedItem, isLoading }: LogListItemProps) => {
    return (
        <Pressable style={styles.container} onPress={() => (selectedItem(items))} disabled={isLoading}>
            <CustomCards>
                <View style={styles.cardContainer}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                        <Ionicons name="person" size={15} color={Colors.primary_shades_bg_6} />
                        <Text style={styles.cardTitle}>{items.EhCustName} - {items.EhId}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignContent: 'center' }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Ionicons name="call" size={15} color={Colors.primary_shades_bg_6} />
                            <Text style={styles.cardTitle}>{items.EhCustMobile}</Text>
                        </View>
                        {isLoading ? (
                            <ActivityIndicator size="small" color={Colors.primary_shades_bg_6} />
                        ) : (
                            <Ionicons name="chevron-forward-circle-outline" size={19} color={Colors.primary_shades_bg_6} />
                        )}
                    </View>
                </View>
            </CustomCards>
        </Pressable>
    );
};

export default LogListItem;

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        marginHorizontal: 10,
        marginBottom: 0,
    },
    cardContainer: {
        flex: 1,
        padding: 8,
    },
    cardTitle: {
        fontSize: 13,
        fontFamily: Fonts.PoppinsMedium,
        marginLeft: 5,
    },
});
