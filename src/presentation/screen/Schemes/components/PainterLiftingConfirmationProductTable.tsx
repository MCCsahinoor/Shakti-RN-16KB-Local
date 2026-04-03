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
import IonIcon from 'react-native-vector-icons/Ionicons';

interface ProductItem {
    product_name: string;
    qualified_vol: string;
    approved_vol: string;
    rejected_vol: string;
    pending_vol: number;
    approved_qty?: string;
}

interface PainterLiftingConfirmationProductTableProps {
    productList: any[];
    csat_rating: string;
    onUpdateQuantity: (item: ProductItem) => void;
    onIconPress: (item: ProductItem) => void;
    buttonLoading: boolean
}

const PainterLiftingConfirmationProductTable: React.FC<PainterLiftingConfirmationProductTableProps> = ({
    productList,
    csat_rating,
    onUpdateQuantity,
    onIconPress,
    buttonLoading,
}) => {
    const [data, setData] = useState(productList);

    const handleQtyChange = (value: string, index: number) => {
        const updatedData = [...data];
        updatedData[index].approved_qty = value;
        setData(updatedData);
    };

    const renderTableRow = (label: string, value: string) => (
        <View style={styles.tableRow}>
            <Text style={styles.labelText}>{label}</Text>
            <Text style={styles.valueText}>{value}</Text>
        </View>
    );

    const renderProductItem = ({ item, index }: { item: ProductItem; index: number }) => (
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
                        <View style={styles.nextIconContainer}>
                            <View
                                style={styles.nextIconBackground}>
                                <TouchableOpacity onPress={() => onIconPress(item)}>
                                    <IonIcon
                                        name="arrow-redo-outline"
                                        size={18}
                                        color={Colors.full_white}
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>

                </LinearGradient>

                <View style={styles.body}>
                    {renderTableRow('Total (Lt/kg)', item.qualified_vol)}
                    {renderTableRow('Already Approved (Lt/kg)', item.approved_vol)}
                    {renderTableRow('Already Rejected (Lt/kg)', item.rejected_vol)}

                    {item.pending_vol > 0 && (
                        <>
                            {renderTableRow('Pending (Lt/kg)', item.pending_vol.toString())}

                            <View style={styles.inputRow}>
                                <Text style={styles.inputLabel}>Approve QTY (Lt/kg):</Text>
                                <View style={styles.inputFieldContainer}>

                                    <CustomInputField
                                        label="Enter "
                                        placeholder="Enter"
                                        keyboardType="numeric"
                                        value={item.approved_qty || ''}
                                        onChangeText={(value: any) => handleQtyChange(value, index)}
                                        requiredStar={false}
                                        isFloatingLabel={false}
                                    />
                                </View>
                            </View>

                            {csat_rating === '1' && (
                                <View style={styles.buttonContainer}>
                                    <CustomButton
                                        title="Update & Confirm"
                                        onPress={() => onUpdateQuantity(item)}
                                        disabled={false}
                                        radius={8}
                                        fontSize={14}
                                        paddingVertical={12}
                                        paddingHorizontal={0}
                                        type="Flat"
                                        bgColor={Colors.primary_shades_bg_4}
                                        useGradient
                                        gradientColors={[
                                            Colors.primary_shades_bg_3,
                                            Colors.primary_shades_bg_5,
                                        ]}
                                        isAPICall={buttonLoading}
                                    />
                                </View>
                            )}
                        </>
                    )}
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
        paddingBottom: 10,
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
        padding: 12,
    },
    headerIcon: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'rgba(255,255,255,0.2)',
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
        fontSize: 12,
        fontFamily: Fonts.PoppinsMedium,
        color: Colors.textColor,
    },
    inputFieldContainer: {
        flex: 1,
    },
    buttonContainer: {
        marginTop: 12,
    },
    nextIconContainer: {
        marginRight: -3,
    },
    nextIconBackground: {
        width: 30,
        height: 30,
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.full_white,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        backgroundColor: Colors.full_white + '20',
    }

});

export default PainterLiftingConfirmationProductTable;
