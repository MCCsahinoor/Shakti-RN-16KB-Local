import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import CustomCards from '../../../components/CustomCards';
import { COMMON_APP_ROUTE_NAME } from '../../../routes/CommonAppRoutes';
import Icon from 'react-native-vector-icons/Ionicons';
import IconFA from 'react-native-vector-icons/FontAwesome';
import { styles } from './ColorMixer.style';
import { colorMixerQuotationDetailsContext } from '../../../context/ColorMixerQuotationDetailsContext';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons'; 

const ColorMixerFormulaAndQuoteDetails: React.FC = ({ navigation, route }: any) => {

    const { selectedPackSize, selectedType, selectedShade, selectedProduct, groupedData } = route.params;
    const [collapsedItems, setCollapsedItems] = useState<{ [key: string]: boolean }>({});
    const { updateCart, selectedColorPlate, removeCart, totalFormula } = colorMixerQuotationDetailsContext();

    useEffect(() => {
        if (!selectedType || !selectedShade || !selectedProduct || !groupedData) {
            if (navigation.canGoBack()) {
                navigation.goBack();
            } else {
                navigation.navigate('DrawerStack', {
                    screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                });
            }
        }
    }, [selectedPackSize, selectedType, selectedShade, selectedProduct, groupedData, navigation]);

    const toggleFavorite = (item: any) => {
        const isCurrentlyInCart = selectedColorPlate.some(cartItem => cartItem.grpName === item.grpName);
        if (isCurrentlyInCart) {
            const cartItemToRemove = selectedColorPlate.find(cartItem => cartItem.grpName === item.grpName);
            if (cartItemToRemove && cartItemToRemove.uniqueId) {
                removeCart(cartItemToRemove.uniqueId);
            }
        } else {
            updateCart(item);
        }
    };

    const toggleCollapse = (item: any) => {
        setCollapsedItems(prev => ({
            ...prev,
            [item.grpName]: !prev[item.grpName]
        }));
    };

    const navigateToCart = () => {
        if (selectedColorPlate.length > 0) {
            const paramsData = {
                customerDetails: selectedColorPlate,
                from: 'formulaCreate'
            }
            navigation.navigate('MainStack', { screen: COMMON_APP_ROUTE_NAME.ColorMixerQuotationDetails, params: paramsData });
        } else {
            Alert.alert('No items in cart', 'Please add items to cart before navigating to the cart');
        }
    }

    const renderFormulaGroup = (item: any, index: number) => {
        const isCollapsed = collapsedItems[item.grpName];
        // Check if item is in cart by comparing grpName
        const isFavorite = selectedColorPlate.some(cartItem => cartItem.grpName === item.grpName);

        return (
            <View key={index} style={{ marginBottom: 10 }}>
                <CustomCards style={styles.formulaCard}>
                    <View style={styles.formulaHeader}>
                        <View style={styles.formulaTitleContainer}>
                            <Text style={styles.formulaTitle}>{item?.grpName}</Text>
                        </View>
                        <View style={styles.formulaActions}>
                            <TouchableOpacity style={styles.actionButton} onPress={() => toggleFavorite(item)} >
                                <Icon
                                    name={isFavorite ? 'checkbox' : 'square-outline'}
                                    size={20}
                                    color={isFavorite ? Colors.GreenColor : Colors.color_black}
                                />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionButton} onPress={() => toggleCollapse(item)} >
                                <Icon
                                    name={isCollapsed ? "chevron-up-circle-outline" : "chevron-down-circle-outline"}
                                    size={20}
                                    color={Colors.color_black}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {isCollapsed && (
                        <View style={styles.formulaDetails}>
                            <View style={styles.formulaHeaderRow}>
                                <View style={styles.colorColumn}>
                                    <Text style={styles.headerText}>Shade</Text>
                                </View>
                                <View style={styles.colourantColumn}>
                                    <Text style={styles.headerText}>Colourant</Text>
                                </View>
                                <View style={styles.shotColumn}>
                                    <Text style={styles.headerText}>Shot</Text>
                                </View>
                            </View>

                            {item.clr && item.clr.map((clr: any, clrIndex: number) => (
                                <View key={clrIndex} style={styles.formulaRow}>
                                    <View style={styles.colorColumn}>
                                        <View style={styles.colorBox}>
                                            <View
                                                style={[
                                                    styles.colorView,
                                                    { backgroundColor: clr.RGB ? `rgb(${clr.RGB})` : Colors.color_light_gray }
                                                ]}
                                            />
                                        </View>
                                    </View>
                                    <View style={styles.colourantColumn}>
                                        <Text style={styles.colourantText}>{clr?.sku_short_desc}</Text>
                                    </View>
                                    <View style={styles.shotColumn}>
                                        <Text style={styles.shotText}>{clr?.scb_shot}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    <View style={styles.pricingSection}>
                        <View style={styles.pricingRow}>
                            <Text style={styles.pricingLabel}>Base Price (with GST)</Text>
                            <View style={styles.pricingValue}>
                                {item.base_sku_mrp_yn && item.base_sku_mrp_yn.toLowerCase() === 'y' && (
                                    <View style={styles.mrpBadge}>
                                        <Text style={styles.mrpText}>MRP</Text>
                                    </View>
                                )}
                                <IconFA name="rupee" size={12} color={Colors.color_black} />
                                <Text style={styles.priceText}>{item?.baseMrp?.toFixed(2) || '0.00'}</Text>
                            </View>
                        </View>

                        <View style={styles.pricingRow}>
                            <Text style={styles.pricingLabel}>Colorant price (with GST)</Text>
                            <View style={styles.pricingValue}>
                                {item.clr_sku_mrp_yn && item.clr_sku_mrp_yn.toLowerCase() === 'y' && (
                                    <View style={[styles.mrpBadge, styles.tertiaryBadge]}>
                                        <Text style={styles.mrpText}>MRP</Text>
                                    </View>
                                )}
                                <IconFA name="rupee" size={12} color={Colors.color_black} />
                                <Text style={styles.priceText}>{item?.total?.toFixed(2) || '0.00'}</Text>
                            </View>
                        </View>

                        <View style={styles.pricingRow}>
                            <Text style={styles.pricingLabel}>Total (with GST)</Text>
                            <View style={styles.pricingValue}>
                                <IconFA name="rupee" size={12} color={Colors.color_black} />
                                <Text style={styles.priceText}>
                                    {((item?.baseMrp || 0) + (item?.total || 0)).toFixed(2)}
                                </Text>
                            </View>
                        </View>
                    </View>
                </CustomCards>
            </View>
        );
    };

    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Mixer Details'}
                showCartIcon={true}
                cartCount={selectedColorPlate.length || 0}
                onCartPress={navigateToCart}
            />
            <View style={{ padding: 10 }}>
                <CustomCards>
                    <View style={{ padding: 10 }}>
                        {selectedShade && (
                            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start' }}>
                                <View style={{ width: 32, height: 32, backgroundColor: 'rgb(' + selectedShade.RGBCode + ')', borderWidth: 1, borderColor: Colors.color_dark_gray + 50, borderRadius: 0 }}></View>
                                <View style={{ marginLeft: 5 }}>
                                    <Text style={{ fontSize: 12, fontFamily: Fonts.PoppinsMedium, color: Colors.color_black, lineHeight: 18 }}>{selectedShade.SCB_Clr_Name}</Text>
                                    <Text style={{ fontSize: 12, fontFamily: Fonts.PoppinsRegular, color: Colors.color_black, lineHeight: 18 }}>{selectedShade.SCB_Clr_Code}</Text>
                                </View>
                            </View>
                        )}
                        <Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>Product:</Text> {selectedProduct?.PRD_Desc}</Text>
                        <Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>Shadecard:</Text> {selectedType?.SCB_Shade_Card}</Text>
                        {selectedPackSize && (<Text style={styles.infoData}><Text style={{ fontWeight: 800 }}>SKU:</Text> {selectedPackSize?.SKU_Pack_Size}</Text>)}
                        <Text style={{ ...styles.infoData, textAlign: 'right', marginTop: 0 }}><Text style={{ fontWeight: 800 }}>Version:</Text> {groupedData && groupedData[0] && groupedData[0].clr && groupedData[0].clr[0] && groupedData[0].clr[0].version_desc}</Text>
                    </View>
                </CustomCards>
            </View>
            <ScrollView style={{ padding: 10 }} contentContainerStyle={{ paddingBottom: 50 }}>
                {groupedData && groupedData.map((item: any, index: number) =>
                    renderFormulaGroup(item, index)
                )}
            </ScrollView>
            <LinearGradient
                colors={[Colors.color_dark_green, Colors.GreenColor]}
                style={styles.gradientContainer}>
                <TouchableOpacity style={styles.footerButton} activeOpacity={0.8}>
                    <View style={styles.footerContent}>
                        <View style={styles.footerLeft}>
                            <Text style={styles.footerButtonText}>View Cart</Text>
                            <Text style={styles.footerSubText}>See your selected items.</Text>
                        </View>
                        <View style={styles.footerRight}>
                            <TouchableOpacity
                                style={styles.cartIconContainer}
                                onPress={navigateToCart}
                                activeOpacity={0.8}>
                                <Ionicons name="cart" size={20} color={Colors.full_white} />
                                <View style={styles.cartBadge}>
                                    <Text style={styles.cartBadgeText}>
                                        {selectedColorPlate.length}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            </LinearGradient>
        </View>
    );
};

export default ColorMixerFormulaAndQuoteDetails;