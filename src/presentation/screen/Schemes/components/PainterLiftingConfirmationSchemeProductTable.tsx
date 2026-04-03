import React, { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    FlatList,
    TouchableOpacity
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { Colors, Fonts } from '../../../theme/theme';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomButton from '../../../components/AllInputs/CustomButtons';

interface PainterLiftingConfirmationSchemeProductTable {
    productList: any[];
}

const PainterLiftingConfirmationSchemeProductTable: React.FC<PainterLiftingConfirmationSchemeProductTable> = ({
    productList,
}) => {
    const [data, setData] = useState(productList);

    const renderTableRow = (label: string, value: string) => (
        <View style={styles.tableRow}>
            <Text style={styles.labelText}>{label}</Text>
            <Text style={styles.valueText}>{value}</Text>
        </View>
    );

    const renderProductItem = ({ item, index }: { item: any; index: number }) => (
        <>
            <View style={styles.card} key={index}>
                <LinearGradient
                    colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                    style={styles.header}>
                    <View style={styles.headerContainer}>
                        <View style={styles.headerIcon}>
                            <Icon name="payments" size={16} color={Colors.full_white} />
                        </View>
                        <Text style={styles.headerTitle}>{item.product_name}</Text>
                    </View>
                </LinearGradient>

                <View style={styles.body}>
                    {renderTableRow('Transaction Date', item.trx_date)}
                    {renderTableRow('Volume (Lt/kg)', item.volume)}
                </View>
            </View>
        </>
    );

    return (
        <FlatList
            data={data}
            renderItem={renderProductItem}
            keyExtractor={(_, idx) => idx.toString()}
            contentContainerStyle={styles.listContainer}
        />
    );
};

const styles = StyleSheet.create({
    listContainer: {
        paddingHorizontal: 10,
        //paddingBottom: 10,
    },
    card: {
        backgroundColor: Colors.full_white,
        borderRadius: 8,
        marginBottom: 16,
        elevation: 3,
        shadowColor: Colors.dark_black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        overflow: 'hidden',
    },
    header: {
        borderRadius: 8
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    headerIcon: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: Colors.full_white + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,

    },
    headerTitle: {
        fontSize: 14,
        fontFamily: Fonts.PoppinsSemiBold,
        color: Colors.full_white,
        flex: 1,
    },
    body: {
        padding: 12,
        backgroundColor: '#fff',
    },
    tableRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 6,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    labelText: {
        fontSize: 12,
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsMedium,
        flex: 1,
    },
    valueText: {
        fontSize: 12,
        color: Colors.textColor,
        fontFamily: Fonts.PoppinsSemiBold,
        flex: 1,
        textAlign: 'right',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 10,
    },
    inputLabel: {
        flex: 1,
        fontSize: 14,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    inputFieldContainer: {
        flex: 1,
    },
    buttonContainer: {
        marginTop: 12,
    },
});

export default PainterLiftingConfirmationSchemeProductTable;
