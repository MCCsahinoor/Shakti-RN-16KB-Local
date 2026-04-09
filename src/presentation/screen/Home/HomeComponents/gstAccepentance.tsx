import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Image, ScrollView, Dimensions } from 'react-native';
import { IGstAcceptanceData } from '../Home';
import { Colors, Fonts } from '../../../theme/theme';
import { AppDispatch } from '../../../store';
import { useDispatch } from 'react-redux';
import { hideAlert, showAlertWithCallbacks } from '../../../store/reducers/alertSlice';
import CustomFullPageModal from '../../../components/CustomFullPageModal';
import LottieView from 'lottie-react-native';
import CustomButton from '../../../components/AllInputs/CustomButtons';
import { DashboardRepository } from '../../../../infrastructure/repositories/Dashboard/Dashboard.repository';
import { InsertDealerGstCnUseCase } from '../../../../domain/useCases/Dashboard/InsertDealerGstCn.useCase';
import { IInsertDealerGstCnCredentials, IInsertDealerGstCnDataResponse } from '../../../../domain/repositories/IDashboardRepository';
import { CommonToastModel } from '../../../utils/ToastMessageModel';
import { homeStyles } from '../HomeStyle/Home.Style';
import BouncyCheckbox from 'react-native-bouncy-checkbox';



interface GstAcceptanceProps {
    gstData: IGstAcceptanceData;
    userDetailsData: any;
    reCallApi: () => void;
}

interface BadgeProps {
    status: boolean;
    text: string;
}

const InsertDealerGstCn = new InsertDealerGstCnUseCase(new DashboardRepository());

const Badge: React.FC<BadgeProps> = ({ status, text }) => {
    return (
        <View style={[homeStyles.gstAcceptanceBadge, { backgroundColor: status ? '#FFF3CD' : '#D1E7DD' }]}>
            <View style={[homeStyles.gstAcceptanceBadgeDot, { backgroundColor: status ? '#FFC107' : '#198754' }]} />
            <Text style={[homeStyles.gstAcceptanceBadgeText, { color: status ? '#856404' : '#0F5132' }]}>
                {text}
            </Text>
        </View>
    );
};


const GstAcceptance: React.FC<GstAcceptanceProps> = ({ gstData, userDetailsData, reCallApi }) => {

    const dispatch = useDispatch<AppDispatch>();
    const [accessModalVisible, setAccessModalVisible] = useState(false);
    const [status, setStatus] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = () => {
        setAccessModalVisible(true);
    }

    useEffect(() => {
        if (gstData && gstData.Value && gstData.Value.length > 0) {
            if (gstData.Value.some(scheme => scheme.New_scheme === 'Y')) {
                setStatus(true);
            } else {
                setStatus(false);
            }
        }
    }, [gstData]);

    const acceptOrReject = (flag: 'Y' | 'N') => {
        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'Declaration for availing GST benefits on Scheme CN',
                subHeaderText: 'Do you want to ' + (flag == 'Y' ? 'Accept' : 'Reject') + ' it?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    onFinalSubmit(flag);
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    }

    const onFinalSubmit = async (flag: 'Y' | 'N') => {
        try {
            setIsLoading(true);
            let jsonData = gstData.Value.filter((item: any) => item.new_scheme == 'Y').map((value: any) => { return { "scheme_id": value.sh_id } })
            const data: IInsertDealerGstCnCredentials = {
                dealer_code: userDetailsData.default_dlr_code ?? '',
                year: gstData.years ?? "",
                month: gstData.months ?? "",
                gst_cn_yn: flag,
                jsonstr: JSON.stringify(jsonData)
            }
            const response: IInsertDealerGstCnDataResponse = await InsertDealerGstCn.execute(data);
            if (response.NoOfRecord > 0) {
                CommonToastModel('success', response.Msg, 3000);
                setTimeout(() => {
                    setAccessModalVisible(false)
                    reCallApi();
                }, 6000);
            } else {
                CommonToastModel('error', response.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Pressable onPress={handleClick} style={homeStyles.gstAcceptanceContainer}>
                <Image
                    source={require('../../../assets/images/gst.png')}
                    style={homeStyles.gstAcceptanceImage}
                />
                <View style={homeStyles.gstAcceptanceContentContainer}>
                    <Text style={homeStyles.gstAcceptanceClickHereHeading}>
                        In {gstData.info?.CurrentMonth}, Declaration for availing GST benefits on Scheme CN
                    </Text>
                    <Text style={homeStyles.gstAcceptanceClickHere}>Click Here</Text>
                </View>
            </Pressable>

            <CustomFullPageModal
                visible={accessModalVisible}
                onClose={() => setAccessModalVisible(false)}
                title={'Declaration for availing GST'}
                headerIconFamily="MaterialCommunityIcons"
                headerIconName="file">

                <ScrollView style={homeStyles.gstAcceptanceScrollContainer}>
                    <LottieView
                        autoPlay
                        loop
                        style={homeStyles.gstAcceptanceLottieEffect}
                        source={require('../../../assets/lotty/Rewardlighteffect.json')}
                    />
                    <View style={homeStyles.gstAcceptanceLottieContainer}>
                        <Text style={homeStyles.gstAcceptanceDeclarationText}>Declaration for availing GST benefits on Scheme CN</Text>
                        <Text style={homeStyles.gstAcceptanceLottieText}>Declaration for {gstData.info?.CurrentMonth ?? '-'}</Text>
                        <View style={homeStyles.gstAcceptanceBadgeContainer}>
                            <Badge status={status} text={status ? 'Pending' : 'Accepted'} />
                        </View>
                    </View>
                    <View style={homeStyles.gstAcceptanceContentContainerNotice}>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ I/We agree to read and confirm to be aware of all scheme documents communicated to me/us through Shakti App or various channels thoroughly before the goods are delivered to me/us.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ I/We shall be deemed to accept all scheme documents, communicated to me/us through this App or various channels for the subject month, unless I/we specifically raise any objection in writing.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ I/We declare that I/we will account for such CN along with GST amount in my/our books/GST returns and reverse the GST input tax credit attributable to such CN in my/our books/GST returns.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ In case of non-compliance at my/our end which will lead to denial of GST benefit of CN to Berger, Berger reserves the right to recover the same with GST along with applicable interest and penalty.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ I/We agree to provide self-certificate/undertaking or CA/CMA certificate as applicable, in accordance with Circular No. 212/6/2024-GST dated 26.06.2024, towards reversal of GST on account of credit notes.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ I/We note that Berger will preserve this confirmation as token of my/our acceptance of the terms hereof.</Text>
                        <Text style={homeStyles.gstAcceptanceNoticeText}>✅ This is in addition to any agreement/terms which may have been entered between Berger and myself/ourselves. In case of any conflict, the terms herein shall apply.</Text>
                    </View>

                    {/* Scheme List Section */}
                    <View style={homeStyles.gstAcceptanceSchemeListContainer}>
                        {gstData.Value && gstData.Value.length > 0 ? (
                            <View style={homeStyles.gstAcceptanceSchemeContainer}>
                                <LottieView
                                    autoPlay
                                    loop
                                    style={homeStyles.gstAcceptanceTwinkleEffect}
                                    source={require('../../../assets/lotty/Twinkle.json')}
                                />
                                <Text style={homeStyles.gstAcceptanceSchemeTitle}>Available Schemes:</Text>
                                {gstData.Value.map((scheme, index) => (
                                    <View key={index} style={homeStyles.gstAcceptanceCheckBoxStyle}>
                                        <BouncyCheckbox
                                            size={22}
                                            fillColor={Colors.primary_shades_bg_5}
                                            unFillColor={Colors.primary_tints_bg_10}
                                            useBuiltInState={false}
                                            disabled={true}
                                            isChecked={true}
                                            style={{ position: 'absolute', left: 0, top: 0 }}
                                        />
                                        <View style={homeStyles.gstAcceptanceSchemeLabel}>
                                            <View style={homeStyles.gstAcceptanceSchemeNameRow}>
                                                <Text style={homeStyles.gstAcceptanceSchemeName}>
                                                    {scheme.Scheme_name}
                                                </Text>
                                                {scheme.New_scheme === 'Y' && (
                                                    <View style={homeStyles.gstAcceptanceNewBadge}>
                                                        <Text style={homeStyles.gstAcceptanceNewBadgeText}>New</Text>
                                                    </View>
                                                )}
                                            </View>
                                            <Text style={homeStyles.gstAcceptanceSchemeDateText}>
                                                ({scheme.Scheme_from_dt} - {scheme.Scheme_to_dt})
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        ) : (
                                <View style={homeStyles.gstAcceptanceNoSchemeContainer}>
                                    <Text style={homeStyles.gstAcceptanceNoSchemeText}>No schemes available</Text>
                            </View>
                        )}
                    </View>
                </ScrollView>
                {status && (
                    <View style={homeStyles.gstAcceptanceButtonContainer}>
                        <View style={homeStyles.gstAcceptanceButtonWrapper}>
                            <CustomButton
                                title={'Reject'}
                                onPress={() => acceptOrReject('N')}
                                type={'Flat'}
                                key={'skip'}
                                paddingVertical={10}
                                paddingHorizontal={5}
                                fontSize={13}
                                disabled={isLoading}
                                bgColor={Colors.primary_shades_bg_5}
                                isAPICall={isLoading}
                                radius={8}
                                useGradient={true}
                                gradientColors={[
                                    Colors.color_dark_red,
                                    Colors.color_Soft_red,
                                ]}
                            />
                        </View>
                        <View style={homeStyles.gstAcceptanceButtonWrapper}>
                            <CustomButton
                                title={'Accept'}
                                onPress={() => acceptOrReject('Y')}
                                type={'Flat'}
                                key={'skip'}
                                paddingVertical={10}
                                paddingHorizontal={5}
                                fontSize={13}
                                disabled={isLoading}
                                bgColor={Colors.primary_shades_bg_5}
                                isAPICall={isLoading}
                                radius={8}
                                useGradient={true}
                                gradientColors={[
                                    Colors.color_medium_green,
                                    Colors.color_greenBlue,
                                ]}
                            />
                        </View>
                    </View>
                )}

            </CustomFullPageModal>
        </>
    );
};



export default GstAcceptance;
