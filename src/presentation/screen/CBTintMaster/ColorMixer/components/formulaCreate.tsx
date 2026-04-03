import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import CustomCards from '../../../../components/CustomCards';
import { ShadecardEntities } from '../../../../../domain/entities/CBTintMaster/FormulaAndQuote/Shadecard.entities';
import { ShadeSearchEntities } from '../../../../../domain/entities/CBTintMaster/FormulaAndQuote/ShadeSearch.entities';
import { ProductListEntities } from '../../../../../domain/entities/CBTintMaster/FormulaAndQuote/ProductList.entities';
import { SKUListEntities } from '../../../../../domain/entities/CBTintMaster/FormulaAndQuote/SKUList.entities';

interface FormulaCreateProps {
    data: any[];
    packSize: SKUListEntities | null;
    shadeCard: ShadecardEntities | null;
    shade: ShadeSearchEntities | null;
    product: ProductListEntities | null;
}

interface ColorItem {
    sku_short_desc: string;
    RGB: string;
    scb_shot: number;
}

interface GroupFormula {
    grpName: string;
    clr: ColorItem[];
}

const FormulaCreate: React.FC<FormulaCreateProps> = ({ data, packSize, shadeCard, shade, product }) => {

    const renderColorRow = (color: ColorItem, index: number) => (
        <View key={index} style={styles.colorRow}>
            <View style={styles.colorNameCol}>
                <Text style={styles.colorNameText}>{color?.sku_short_desc}</Text>
            </View>
            <View style={styles.colorBoxCol}>
                <View style={styles.colorBox}>
                    <View
                        style={[
                            styles.colorView,
                            { backgroundColor: color.RGB ? `rgb(${color.RGB})` : 'transparent' }
                        ]}
                    />
                </View>
            </View>
            <View style={styles.shotCol}>
                <Text style={styles.shotText}>{color?.scb_shot}</Text>
            </View>
        </View>
    );

    const renderFormulaCard = (item: GroupFormula, index: number) => (
        <CustomCards key={index}>
            <View style={styles.inputCard}>
                <View style={styles.headerRow}>
                    <View style={styles.headerCol}>
                        <Text style={styles.groupNameText}>{item?.grpName}</Text>
                    </View>
                </View>

                <View style={styles.gridContainer}>
                    <View style={styles.headerGridRow}>
                        <View style={styles.packCol}>
                            <Text style={styles.headerText}>Pack</Text>
                        </View>
                        <View style={styles.colourantCol}>
                            <Text style={styles.headerText}>Colourant</Text>
                        </View>
                        <View style={styles.emptyCol}>
                            <Text style={styles.headerText}>Shade</Text>
                        </View>
                        <View style={styles.shotHeaderCol}>
                            <Text style={styles.headerText}>Shot</Text>
                        </View>
                    </View>

                    <View style={styles.contentRow}>
                        <View style={styles.packValueCol}>
                            <Text style={styles.packValueText}>
                                {packSize && packSize?.SKU_Pack_Size}
                            </Text>
                        </View>
                        <View style={styles.colorsContainer}>
                            {item.clr?.map((color, colorIndex) =>
                                renderColorRow(color, colorIndex)
                            )}
                        </View>
                    </View>
                </View>
            </View>
        </CustomCards>
    );

    return (
        <>
            <ScrollView style={styles.container}>
                <CustomCards>
                    <View style={{ padding: 10 }}>
                        {shade && (
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                                <View style={{ width: 32, height: 32, backgroundColor: 'rgb(' + shade.RGBCode + ')', borderWidth: 1, borderColor: Colors.color_dark_gray + 50, borderRadius: 0 }}></View>
                                <View style={{ marginLeft: 5 }}>
                                    <Text style={{ fontSize: 12, fontFamily: Fonts.PoppinsMedium, color: Colors.color_black, lineHeight: 18 }}>{shade.SCB_Clr_Name}</Text>
                                    <Text style={{ fontSize: 12, fontFamily: Fonts.PoppinsRegular, color: Colors.color_black, lineHeight: 18 }}>{shade.SCB_Clr_Code}</Text>
                                </View>
                            </View>
                        )}
                        <Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>Product:</Text> {product?.PRD_Desc}</Text>
                        <Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>Shadecard:</Text> {shadeCard?.SCB_Shade_Card}</Text>
                        <Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>SKU:</Text> {packSize?.SKU_Pack_Size}</Text>
                        <Text style={{ ...styles.infoData, textAlign: 'right', marginTop: 0 }}><Text style={{ fontWeight: 800 }}>Version:</Text> {data && data[0] && data[0].clr && data[0].clr[0] && data[0].clr[0].version_desc}</Text>
                    </View>
                </CustomCards>
                <View style={{ marginTop: 10 }}>
                    {data?.map((item, index) => renderFormulaCard(item, index))}
                </View>
            </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: Colors.pageBackground,
    },
    inputCard: {
        padding: 15,
    },
    headerRow: {
        marginBottom: 10,
    },
    headerCol: {
        flex: 1,
    },
    groupNameText: {
        fontSize: 14,
        color: '#333',
        textAlign: 'center',
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 20
    },
    gridContainer: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 4,
        backgroundColor: Colors.full_white
    },
    headerGridRow: {
        flexDirection: 'row',
        backgroundColor: '#f5f5f5',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    packCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    colourantCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shotHeaderCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 12,
        color: '#666',
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 18
    },
    contentRow: {
        flexDirection: 'row',
    },
    packValueCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#e0e0e0',
    },
    packValueText: {
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
    },
    colorsContainer: {
        flex: 10,
    },
    colorRow: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    colorNameCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
    },
    colorNameText: {
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
        fontFamily: Fonts.PoppinsRegular,
    },
    colorBoxCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    colorBox: {
        width: 20,
        height: 20,
        borderRadius: 2,
        borderWidth: 1,
        borderColor: '#ddd',
        justifyContent: 'center',
        alignItems: 'center',
    },
    colorView: {
        width: 16,
        height: 16,
        borderRadius: 1,
    },
    shotCol: {
        flex: 2,
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    shotText: {
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
        fontFamily: Fonts.PoppinsRegular,
    },
    infoData: {
        marginTop: 5,
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.color_black,
        lineHeight: 18
    }
});

export default FormulaCreate;
