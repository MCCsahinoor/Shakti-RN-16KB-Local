import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { Colors, Fonts } from '../../../../theme/theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useUserDetails } from '../../../../hooks/userDetailsHooks';
import { colorMixerQuotationDetailsContext } from '../../../../context/ColorMixerQuotationDetailsContext';
import { formatIndianCurrency } from '../../../../utils/formatIndianCurrency';
import { IGroupedQuotation } from '../../../../../domain/entities/CBTintMaster/QuotationLog/QuotationLogDetailsService.entities';
import LinearGradient from 'react-native-linear-gradient';
import CustomButton from '../../../../components/AllInputs/CustomButtons';
import ViewShot from 'react-native-view-shot';
import { CommonToastModel } from '../../../../utils/ToastMessageModel';
import Share from 'react-native-share';
import { QuotationLogRepository } from '../../../../../infrastructure/repositories/CBTintMaster/QuotationLog/QuotationLog.repository';
import { QuotationEstimateInsertUseCase } from '../../../../../domain/useCases/CBTintMaster/QuotationLog/QuotationEstimateInsert.useCase';
import { IQuotationEstimateInsertReq, IQuotationEstimateInsertRes } from '../../../../../domain/repositories/CBTintMaster/IQuotationLogRepository';

interface LogSharingProps {
    customerInfo: {
        customerName: string;
        contactNumber: string;
    }
    date: string;
    totalAmount: number;
    allListedItems: any[];
}

interface insertClrntObj {
    base_sku: string;
    base_price: number;
    color_code: string;
    color_name: string;
    clrnt_sku: string;
    clrnt_price: number;
    qty: number;
}

const quotationLogRepository = new QuotationLogRepository();
const quotationEstimateInsertUseCase = new QuotationEstimateInsertUseCase(quotationLogRepository);

const LogSharing: React.FC<LogSharingProps> = ({ customerInfo, date, totalAmount, allListedItems }) => {

    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const { favColorPlate, totalColorPlate } = colorMixerQuotationDetailsContext();
    const ref = useRef<ViewShot>(null);

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);


    const onCaptureScreenshot = async () => {
        try {
            if (ref.current && ref.current.capture) {
                const uri = await ref.current.capture();
                if (allListedItems && uri) {
                    let arr: insertClrntObj[] = [];
                    allListedItems.forEach(item => {
                        item.clr.forEach((i: any) => {
                            arr.push({
                                base_sku: i.base_sku_code,
                                base_price: i.base_sku_mrp,
                                color_code: item.shadeData.scb_clr_code,
                                color_name: item.shadeData.scb_clr_name,
                                clrnt_sku: i.clr_sku_code,
                                clrnt_price: i.clr_sku_mrp,
                                qty: item.quantity
                            })
                        })
                    });
                    const data: IQuotationEstimateInsertReq = {
                        hdr_id: "0",
                        dealer_code: userDetails.userId ?? "",
                        cust_name: customerInfo.contactNumber ?? "",
                        cust_mobile: customerInfo.contactNumber ?? "",
                        jsonstr: JSON.stringify(arr)
                    }
                    insertClrntObj(data, uri);
                }
            } else {
                CommonToastModel('error', 'Unable to capture screenshot. Please try again.', 8000);
            }
        } catch (error) {
            CommonToastModel('error', 'Failed to capture screenshot. Please try again.', 8000);
        }
    }

    const insertClrntObj = async (data: any, imageData: any) => {
        try {
            const res: IQuotationEstimateInsertRes = await quotationEstimateInsertUseCase.execute(data);
            if (res && res.NoOfRecord > 0) {
                shareContent(imageData);
            } else {
                CommonToastModel('error', 'Something went wrong! Please try again sometime.', 8000);
            }
        } catch (error) {
            console.log(error, "error");
        } finally {

        }
    }

    const shareContent = async (uri: any) => {
        const shareOptions = {
            message: 'CB Tint Master Quotation Details',
            url: uri,
        };
        await Share.open(shareOptions).then((res) => {
            console.log(res);
        }).catch((err) => {
            err && console.log(err);
            CommonToastModel('error', err.error.response.data.errorMessage ? err.error.response.data.errorMessage : 'Something went wrong! Please try again sometime.', 8000);
        });
    };

    return (
        <>
            <ScrollView style={styles.container}>
                <ViewShot ref={ref} options={{ fileName: "Your-File-Name", format: "jpg", quality: 1 }}>
                    <View style={styles.ShareContact}>
                        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                            <Image
                                source={require('../../../../assets/images/berger1001.png')}
                                style={{
                                    height: 80,
                                    width: 80,
                                    objectFit: 'contain',
                                }}
                            />
                            <View>
                                {userDetails && <Text style={{ ...styles.contactInfo, marginBottom: 8, fontFamily: Fonts.RobotoBold, color: Colors.primary_shades_bg_9 }}> {userDetails.userFullName}({userDetails.userId})</Text>}
                                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0 }}>
                                    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                                        <Ionicons name={'person-circle-outline'} size={13} color={Colors.primary_shades_bg_2} />
                                        <Text style={{ ...styles.contactInfo }}>{customerInfo.customerName}</Text>
                                    </View>
                                    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                                        <Ionicons name={'call'} size={13} color={Colors.primary_shades_bg_2} />
                                        <Text style={{ ...styles.contactInfo }}>{customerInfo.contactNumber}</Text>
                                    </View>
                                    {date && (
                                        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                                            <Ionicons name={'calendar-outline'} size={13} color={Colors.primary_shades_bg_2} />
                                            <Text style={{ ...styles.contactInfo }}>{date}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        </View>
                        <View>
                            <LinearGradient
                                style={styles.bottomGradient}
                                locations={[0, 0.5, 1]}
                                useAngle={true}
                                angle={90}
                                colors={['#ffffff00', Colors.primary_shades_bg_1 + 90, '#ffffff00']}
                            />
                        </View>
                        {allListedItems.map((product: IGroupedQuotation) => (
                            <View style={styles.cardFlat} key={product.uniqueId}>
                                <Text style={styles.detailsInfo}>{product.grpName}</Text>
                                <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <View style={{ marginTop: 5, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                                        <View style={{ ...styles.productImage, backgroundColor: 'rgb(' + product.shadeData.RGB + ')' }}></View>
                                        <View>
                                            <Text style={{ ...styles.detailsInfoData }} numberOfLines={1}>{product.shadeData.scb_clr_name} - {product.shadeData.scb_clr_code}</Text>
                                            <Text style={{ ...styles.detailsInfoData }}>{product.quantity} X {product.finalPrice}</Text>
                                        </View>
                                    </View>
                                    <View style={{ width: '100%' }}>
                                        <Text style={{ ...styles.detailsInfoData, fontSize: 11, fontFamily: Fonts.RobotoBold, textAlign: 'right', color: Colors.GreenColor }}>₹ {product.netTotal > 0 ? formatIndianCurrency(product.netTotal) : formatIndianCurrency(product.netTotal)}</Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                        <View style={styles.footerContainer}>
                            <Text style={styles.footerText}>Total (with GST):</Text>
                            <Text style={styles.footerText}><Text style={{ fontFamily: Fonts.RobotoMedium }}>₹ </Text>{formatIndianCurrency(totalAmount)}</Text>
                        </View>
                        <View style={{ marginTop: 10 }}>
                            <Text style={{ ...styles.disclaimer }}>
                                This document is intended as an estimate/quote only and may be subject to a final technical assessment of your
                                requirements.
                                By providing this document, we make no representations as to any equipment and/or services that you may have
                                or require.
                                The information within this document is proprietary and confidential and must not be disseminated to, or used
                                by, third parties without our consent.
                            </Text>
                            <Text style={{ ...styles.disclaimer }}>
                                Due to screen limitations, colors seen here may not accurately reflect painted colors.
                                To confirm your color
                                choices, visit your neighborhood Berger Paints Store and refer to our in-store shade-cards.This Preview
                                is generated by Mobile App. Presented By Berger Paints India Ltd
                            </Text>
                            <Text style={{ ...styles.disclaimer, color: Colors.RedColor }}>
                                Berger Paints India Limited is not responsible for the content and photos shared by users of their color/estimate sharing tools.
                            </Text>
                        </View>
                    </View>
                </ViewShot>
            </ScrollView>
            <CustomButton
                title="SHARE"
                onPress={() => onCaptureScreenshot()}
                isAPICall={false}
                disabled={false}
                radius={0}
                fontSize={14}
                paddingVertical={12}
                paddingHorizontal={24}
                type="Flat"
                bgColor={Colors.primary_shades_bg_4}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: Colors.pageBackground,
    },
    ShareContact: {
        padding: 10,
        borderRadius: 10,
        backgroundColor: '#ebebeb',
        borderWidth: 1,
        borderColor: '#dcdcdc',
        marginBottom: 30,
    },
    contactInfo: {
        fontSize: 12,
        fontFamily: Fonts.RobotoMedium,
        color: Colors.primary_shades_bg_4,
    },
    productImage: {
        width: 25,
        height: 25,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: Colors.primary_shades_bg_4 + 20,
    },
    disclaimer: {
        fontSize: 10,
        fontFamily: Fonts.RobotoRegular,
        color: Colors.primary_shades_bg_7,
        marginTop: 5,
        textAlign: 'justify'
    },
    footerContainer: {
        padding: 10,
        backgroundColor: Colors.primary_shades_bg_5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    footerText: {
        fontSize: 11,
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 20,
    },
    cardFlat: {
        backgroundColor: Colors.full_white,
        marginTop: 5,
        padding: 8,
        borderRadius: 5,
    },
    detailsInfo: {
        fontSize: 11,
        color: Colors.primary_shades_bg_4,
        fontFamily: Fonts.RobotoMedium,
    },
    detailsInfoData: {
        fontSize: 10,
        color: '#636363',
        fontFamily: Fonts.RobotoMedium,
    },
    bottomGradient: {
        marginTop: 5,
        height: 2,
        marginBottom: 2,
    }
});

export default LogSharing;
