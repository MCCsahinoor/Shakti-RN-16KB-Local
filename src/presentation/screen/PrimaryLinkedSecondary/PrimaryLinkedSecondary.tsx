import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { Colors, Fonts, ShimmerColors, ShimmerHeaderColors } from '../../theme/theme';
import CustomInputField from '../../components/AllInputs/CustomInputField';
import FontAwesome from 'react-native-vector-icons/FontAwesome5';
import { DetailsIcon } from '../../components/svg/details';
import { GetSchemeLRPDlrSmryUseCase } from '../../../domain/useCases/PrimaryLinkedSecondary/SchemeLRPDlrSmry.UseCase';
import { PrimaryLinkedSecondaryRepo } from '../../../infrastructure/repositories/PrimaryLinkedSecondary/PrimaryLinkedSecondary.repository';
import { CommonToastModel } from '../../utils/ToastMessageModel';
import { useUserDetails } from '../../hooks/userDetailsHooks';
import { Detail, History, I_SchemeLRPDlrSmry_Request, I_SchemeLRPDlrSmry_Response, I_SearchPaintsScheme_Request, I_SearchPaintsScheme_Res } from '../../../domain/repositories/IPrimaryLinkedSecondaryRepository';
import { searchPaintsSchemeUseCase } from '../../../domain/useCases/PrimaryLinkedSecondary/searchPaintsScheme.UseCase';
import CustomShimmerEffect from '../../components/CustomShimmerEffect';
import PainterCard from './PainterCard';
import { COMMON_APP_ROUTE_NAME } from '../../routes/CommonAppRoutes';
import CustomPageHeader from '../../components/Header/CustomPageHeader';

const PrimaryLinkedSecondaryUC = new GetSchemeLRPDlrSmryUseCase(new PrimaryLinkedSecondaryRepo())
const searchPaintsSchemeUC = new searchPaintsSchemeUseCase(new PrimaryLinkedSecondaryRepo())

interface PrimaryLinkedSecondaryProps {
    navigation: any;
}

const PrimaryLinkedSecondary: React.FC<PrimaryLinkedSecondaryProps> = ({ navigation }) => {
    const [mobileNo, setMobileNo] = useState('');
    const [userDetailsData, setUserDetailsData] = useState<any>(null);
    const { isLoading, userDetails, fetchUserDetails } = useUserDetails();
    const [pointsDetails, setPointsDetails] = useState<Detail[] | null>(null)
    const [painterDetails, setPainterDetails] = useState<I_SearchPaintsScheme_Res | null>(null);
    const [painterCardLoader, setPainterCardLoader] = useState(false);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [linkedHistory, setLinkedHistory] = useState<History[] | null>(null);

    const redirect = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        }
    };

    useEffect(() => {
        if (!userDetailsData) {
            fetchUserDetails();
            setUserDetailsData(userDetails);
        }
    }, [userDetails, isLoading]);

    // Fetch Shadecard
    useEffect(() => {
        fetchAccessRequest();
        setDetailsLoading(true)
    }, [userDetailsData]);

    const onChange = (text: string) => {
        setMobileNo(text);
    }

    const fetchAccessRequest = async () => {
        if (userDetailsData) {
            try {
                const data: I_SchemeLRPDlrSmry_Request = {
                    dealer_code: userDetailsData.default_dlr_code,
                };
                setPointsDetails(null);
                const res: I_SchemeLRPDlrSmry_Response = await PrimaryLinkedSecondaryUC.execute(data);
                if (res && res.details) {
                    setPointsDetails(res.details);
                } else {
                    navigation.replace('DrawerStack', {
                        screen: COMMON_APP_ROUTE_NAME.HomeScreen,
                    })
                    setPointsDetails(null);
                }
                if (res && res.history) {
                    setLinkedHistory(res.history);
                } else {
                    setLinkedHistory(null);
                }
            } catch (error: any) {
                CommonToastModel('error', error.message, 3000);
            } finally {
                setDetailsLoading(false);
            }
        }
    };

    // useEffect(() => {
    //     if (mobileNo.length == 10) {
    //         searchPainter(mobileNo);
    //         setPainterCardLoader(true);
    //     }
    // }, [mobileNo]);

    const searchPainter = async (number: string) => {
        if (number.length !== 10) {
            CommonToastModel('error', 'Please enter 10 digit number for search painter', 3000);
            return;
        }
        try {
            const data: I_SearchPaintsScheme_Request = {
                dealer_code: userDetailsData.default_dlr_code,
                painter_mobile: number
            }
            const res: I_SearchPaintsScheme_Res = await searchPaintsSchemeUC.execute(data);
            if (res) {
                setPainterDetails(res);
            } else {
                setPainterDetails(null);
                CommonToastModel('error', 'Painter not found', 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setPainterCardLoader(false);
        }
    }

    const handleClose = () => {
        setPainterDetails(null);
        setMobileNo('');
    }

    const handlePainterLinkSuccess = () => {
        fetchAccessRequest();
        setDetailsLoading(true);
    };

    const gotoHistory = () => {
        navigation.navigate('MainStack', {
            screen: COMMON_APP_ROUTE_NAME.LinkedHistory,
            params: {
                linkedHistory: linkedHistory
            }
        })
    }

    return (
        <View style={styles.mainContainer}>
            <CustomPageHeader
                navigation={navigation}
                headerTitle={'Primary Linked Secondary'}
                borderRadius={0}
            />
            <ImageBackground style={styles.loginBg} source={require('../../assets/images/bgImage.png')}>
                <View style={{ justifyContent: 'center' }}>
                    {pointsDetails && (
                        <>
                            <Text style={{ ...styles.summaryTitle, marginTop: 0 }}>{pointsDetails[0].dealer_name} - ({pointsDetails[0].dealer_code})</Text>
                            <View style={{ ...styles.summaryCard, marginTop: 5 }}>
                                <Text style={styles.summaryTitle}>{pointsDetails[0].scheme_name} - ({pointsDetails[0].scheme_period})</Text>
                                <View style={styles.summaryRow}>
                                    <View style={styles.summaryColumn}>
                                        <Text style={styles.summaryValue}>{pointsDetails[0].appl_vol_tot}</Text>
                                        <Text style={styles.summaryLabel}>Luxury Primary Lifting{`\n`}</Text>
                                    </View>
                                    <View style={styles.summaryColumn}>
                                        <Text style={styles.summaryValue}>{pointsDetails[0].pntr_vol_tot}</Text>
                                        <Text style={styles.summaryLabel}>Sec. Vol. on which additional DBT is approved</Text>
                                    </View>
                                    <View style={styles.summaryColumn}>
                                        <Text style={styles.summaryValue}>{pointsDetails[0].balance_vol}</Text>
                                        <Text style={styles.summaryLabel}>Available Volume{`\n`}for Additional DBT{`\n`}</Text>
                                    </View>
                                </View>
                            </View>
                        </>
                    )}
                    {detailsLoading && (
                        <View style={{ marginTop: 10 }}>
                            <CustomShimmerEffect
                                count={1}
                                height={110}
                                width="100%"
                                borderRadius={8}
                                shimmerColors={ShimmerHeaderColors}
                            />
                        </View>
                    )}

                    <Pressable disabled={detailsLoading} onPress={() => gotoHistory()} style={{ display: 'flex', flexDirection: 'row', alignContent: 'center', justifyContent: 'flex-end', marginTop: 10 }}>
                        <Text style={styles.subHederMain}>
                            Redemption History
                        </Text>
                        <DetailsIcon color={Colors.full_white} />
                    </Pressable>
                </View>
            </ImageBackground>
            <View style={{ marginHorizontal: 20, marginTop: -20, position: 'relative' }}>
                <View style={{ display: 'flex', flexDirection: 'row', alignContent: 'center', justifyContent: 'space-between' }}>
                    <View style={{ flex: 1 }}>
                        <CustomInputField
                            label="Painter No."
                            requiredStar={true}
                            value={mobileNo}
                            onChangeText={onChange}
                            multiline={false}
                            placeholder={'Enter Mobile Number'}
                            maxLength={10}
                            error={mobileNo.length != 10 ? 'Please enter 10 digit number for search painter' : ''}
                            isFloatingLabel={false}
                            keyboardType={'numeric'}
                        />
                    </View>
                    <Pressable style={styles.searchButton} onPress={() => {
                        if (mobileNo.length == 10) {
                            searchPainter(mobileNo);
                            setPainterCardLoader(true)
                        } else {
                            CommonToastModel('error', 'Please enter 10 digit number for search painter', 3000);
                        }
                    }}>
                        <FontAwesome name="search" size={20} color={Colors.secondary_shades_bg} />
                    </Pressable>
                </View>
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <View style={{ ...styles.container }}>
                    <View style={{ marginHorizontal: 5 }}>
                        {!painterCardLoader && painterDetails && (
                            <PainterCard
                                painter={painterDetails}
                                navigation={navigation}
                                onClose={() => handleClose()}
                                dlrCode={userDetailsData.default_dlr_code}
                                onSuccess={handlePainterLinkSuccess}
                            />
                        )}
                        {painterCardLoader && (
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <CustomShimmerEffect
                                    count={1}
                                    height={300}
                                    width="100%"
                                    borderRadius={8}
                                />
                            </View>
                        )}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        backgroundColor: Colors.pageBackground,
    },
    flex: {},
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    container: {
        backgroundColor: Colors.pageBackground
    },
    searchButton: {
        backgroundColor: Colors.full_white,
        marginLeft: 10,
        padding: 10,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        height: 45,
        borderWidth: 1,
        borderColor: Colors.color_gray,
        marginTop: -1
    },
    summaryCard: {
        marginTop: 10,
        marginBottom: 5,
        backgroundColor: Colors.dark_black + '50',
        paddingVertical: 15,
        paddingTop: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.color_gray + '90',
    },
    summaryTitle: {
        textAlign: 'center',
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 16,
        fontSize: 10,
    },
    summaryRow: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignContent: 'center',
        alignItems: 'center',
        paddingTop: 15,
    },
    summaryColumn: {
        width: '33.33%',
    },
    summaryValue: {
        textAlign: 'center',
        color: Colors.full_white,
        fontFamily: Fonts.RobotoBold,
        lineHeight: 20,
        fontSize: 20,
        marginBottom: 10,
    },
    summaryLabel: {
        textAlign: 'center',
        color: Colors.full_white + '95',
        fontFamily: Fonts.PoppinsMedium,
        lineHeight: 16,
        fontSize: 10,
    },
    subHederMain: {
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 13,
        textAlign: 'right',
        lineHeight: 18,
        marginRight: 10
    },
    hederMain: {
        color: Colors.full_white,
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 15,
        lineHeight: 18
    },
    loginBg: {
        height: 250,
        padding: 20,
        resizeMode: 'contain'
    },
    menuButton: {
        padding: 10,
        borderRadius: 8,
        backgroundColor: '#ffffff10',
        marginRight: 10
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    pageTitle: {
        fontFamily: Fonts.PoppinsMedium,
        fontSize: 16,
        color: Colors.textColor,
        textAlign: 'center',
    },
    pageSubtitle: {
        fontFamily: Fonts.PoppinsRegular,
        fontSize: 12,
        color: Colors.lightGreyText,
        textAlign: 'center',
        marginTop: 8,
    },
});

export default PrimaryLinkedSecondary;
