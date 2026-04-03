import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import CustomPageHeader from '../../../components/Header/CustomPageHeader';
import { Colors, Fonts } from '../../../theme/theme';
import CustomInnerPageHeader from '../../../components/Header/CustomInnerPageHeader';
import ProductCard from './components/ProductCard';
import { colorMixerQuotationDetailsContext } from '../../../context/ColorMixerQuotationDetailsContext';
import { IGroupedQuotation } from '../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLogDetailsService.entities';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { formatIndianCurrency } from '../../../utils/formatIndianCurrency';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import CustomBottomSheet from '../../../components/CustomBottomSheet';
import CustomInputField from '../../../components/AllInputs/CustomInputField';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import LogSharing from './components/logSharing';
import { CommonToastModel } from '../../../utils/ToastMessageModel';

interface IColorMixerQuotationDetails {
    navigation: any;
    route: any;
}

const ColorMixerQuotationDetails: React.FC<IColorMixerQuotationDetails> = ({ navigation, route }: any) => {

    const { favColorPlate, removeFavColorPlate, updateFavColorPlate, totalColorPlate, selectedColorPlate, removeCart, updateFormulaData, totalFormula } = colorMixerQuotationDetailsContext();
    const [isVisible, setIsVisible] = useState(false);
    const [shareLogModal, setShareLogModal] = useState(false);
    const [allListedItems, setAllListedItems] = useState<any[]>([]);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const { customerDetails, from } = route.params;


    useEffect(() => {
        if (from === 'formulaCreate') {
            setAllListedItems(selectedColorPlate);
            setTotalAmount(totalFormula);
        } else if (from === 'quotationLog') {
            setAllListedItems(favColorPlate);
            setTotalAmount(totalColorPlate);
        }
    }, [from, selectedColorPlate, favColorPlate, totalFormula, totalColorPlate])


    const handleDelete = (id: string) => {
        if (from === 'formulaCreate') {
            removeCart(id);
        } else if (from === 'quotationLog') {
            removeFavColorPlate(id);
        }

    };

    const handleQuantityChange = (id: string, newQuantity: number) => {
        if (from === 'formulaCreate') {
            updateFormulaData(id, newQuantity);
        } else if (from === 'quotationLog') {
            updateFavColorPlate(id, newQuantity);
        }
    };

    const shareData = () => {
        setIsVisible(true);
    }

    const [customerInfo, setCustomerInfo] = useState({
        customerName: '',
        contactNumber: '',
    });

    const changeValue = (value: any, type: string) => {
        setCustomerInfo(prev => ({ ...prev, [type]: value }));
    }

    useEffect(() => {
        setCustomerInfo({
            customerName: customerDetails.eh_cust_name,
            contactNumber: customerDetails.eh_cust_mobile,
        });
    }, [customerDetails]);


    const submitForm = () => {
        console.log(customerInfo, "customerInfo");
        if (!customerInfo.customerName || !customerInfo.contactNumber ||
            customerInfo.customerName === '' || customerInfo.contactNumber === '' ||
            customerInfo.customerName === null || customerInfo.contactNumber === null ||
            customerInfo.customerName === undefined || customerInfo.contactNumber === undefined) {
            CommonToastModel('error', 'Please enter the customer information', 3000);
        } else {
            setIsVisible(false);
            setShareLogModal(true);
        }
    }

    const navigateToCart = () => { }


    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle={'Quotation Details'}
                showCartIcon={true}
                cartCount={allListedItems.length || 0}
                onCartPress={navigateToCart}
            />

            <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.contentContainer}>
                    {allListedItems.map((product: IGroupedQuotation) => (
                        <ProductCard
                            key={product.grpName}
                            product={product}
                            onDelete={handleDelete}
                            onQuantityChange={handleQuantityChange}
                        />
                    ))}
                </View>
                {isVisible && (
                    <CustomBottomSheet
                        isVisible={isVisible}
                        onClose={() => setIsVisible(true)}
                        sheetTitle={''}
                        hideCloseButton={true}>
                        <View style={{ padding: 10 }}>
                            <Text style={{ fontSize: 16, fontFamily: Fonts.RobotoBold, color: Colors.primary_shades_bg_5 }}>Please enter the customer information</Text>
                            <View style={{ marginTop: 10 }}>
                                <CustomInputField
                                    label="Customer Name"
                                    requiredStar={true}
                                    value={customerInfo.customerName}
                                    onChangeText={(value: any) => changeValue(value, 'customerName')}
                                    multiline={false}
                                    error={''}
                                    isFloatingLabel={false}
                                />
                                <CustomInputField
                                    label="Contact Number"
                                    requiredStar={true}
                                    value={customerInfo.contactNumber}
                                    onChangeText={(value: any) => changeValue(value, 'contactNumber')}
                                    multiline={false}
                                    error={''}
                                    isFloatingLabel={false}
                                    keyboardType={'numeric'}
                                    maxLength={10}
                                />
                            </View>
                            <View style={{ marginTop: 10, display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View style={{ width: '48%' }}>
                                    <CustomButton
                                        title={'Close'}
                                        onPress={() => setIsVisible(false)}
                                        type={'Stroked'}
                                        paddingVertical={15}
                                        paddingHorizontal={10}
                                        fontSize={14}
                                        isAPICall={false}
                                        disabled={false}
                                        bgColor={Colors.primary_shades_bg_5}
                                        fontFamily={Fonts.RobotoBold}
                                        radius={8}
                                        useGradient={false}
                                        gradientColors={[
                                            Colors.primary_shades_bg_2,
                                            Colors.primary_shades_bg_5,
                                        ]}
                                    />
                                </View>
                                <View style={{ width: '48%' }}>
                                    <CustomButton
                                        title={'Confirm'}
                                        onPress={() => submitForm()}
                                        type={'Flat'}
                                        paddingVertical={15}
                                        paddingHorizontal={10}
                                        fontSize={14}
                                        isAPICall={false}
                                        disabled={false}
                                        bgColor={Colors.primary_shades_bg_5}
                                        fontFamily={Fonts.RobotoBold}
                                        radius={8}
                                        useGradient={true}
                                        gradientColors={[
                                            Colors.primary_shades_bg_2,
                                            Colors.primary_shades_bg_5,
                                        ]}
                                    />
                                </View>
                            </View>
                        </View>
                    </CustomBottomSheet>
                )}
            </ScrollView>
            <TouchableOpacity
                style={styles.premiumShareButton}
                onPress={() => shareData()}
                activeOpacity={0.85}>
                <LinearGradient
                    colors={[
                        Colors.primary_shades_bg_3,
                        Colors.primary_shades_bg_5,
                    ]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.premiumShareGradient}>
                    <Icon
                        name="share"
                        size={28}
                        color={Colors.full_white}
                        style={{
                            shadowColor: Colors.primary_shades_bg_4,
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.3,
                            shadowRadius: 4,
                            elevation: 4,
                        }}
                    />
                </LinearGradient>
            </TouchableOpacity>
            <View style={styles.footerContainer}>
                <Text style={styles.footerText}>Total (with GST):</Text>
                <Text style={styles.footerText}>{formatIndianCurrency(totalAmount)}</Text>
            </View>


            <CustomFullPageModal
                visible={shareLogModal}
                onClose={() => setShareLogModal(false)}
                title={'Details'}
                headerIconFamily="MaterialCommunityIcons"
                headerIconName="cube-outline">
                <LogSharing
                    customerInfo={customerInfo}
                    date={customerDetails.eh_date}
                    totalAmount={totalAmount}
                    allListedItems={allListedItems}
                />
            </CustomFullPageModal>


        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    },
    scrollContainer: {
        flex: 1,
    },
    contentContainer: {
        paddingVertical: 16,
        marginBottom: 70,
    },
    footerContainer: {
        padding: 10,
        backgroundColor: Colors.primary_shades_bg_5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 20,
    },
    premiumShareButton: {
        position: 'absolute',
        bottom: 55,
        right: 10,
        zIndex: 10,
        borderRadius: 24,
        width: 50,
        height: 50,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 6,
        elevation: 6,
        borderWidth: 1.5,
        borderColor: Colors.primary_tints_bg_8,
        overflow: 'hidden',
    },
    premiumShareGradient: {
        flex: 1,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default ColorMixerQuotationDetails;
