import { ScrollView, Text, View } from "react-native";
import { SiteSamplingStyle } from "./SiteSamplingStyle";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import CustomCards from "../../../components/CustomCards";
import { Colors, Fonts } from "../../../theme/theme";
import LinearGradient from 'react-native-linear-gradient';
import { GetSiteSamplingDtlsDataEntities, GetSiteSamplingListDataEntities, IGetSiteSamplingDtlsDataProps } from "../../../../domain/entities/SiteSampling/GetSiteSamplingListData.entities";
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Icon from 'react-native-vector-icons/Ionicons';
import { useEffect, useState } from "react";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { I_Get_Site_Confirmation_Request, I_Get_Site_Confirmation_Response, I_Get_Site_Sampling_Dtls_Request, I_Get_Site_Sampling_Dtls_Response } from "../../../../domain/repositories/ISiteSamplingRepository";
import { SiteSamplingRepository } from "../../../../infrastructure/repositories/SiteSampling/SiteSamplingRepository";
import { GetSiteSamplingDetailUseCase } from "../../../../domain/useCases/SiteSampling/GetSiteSamplingDetail.UseCase";
import NoDataFound from "../../../components/NoDataFound";
import ShimmerCard from "../IdeaLeads/Components/ShimmerCard";
import CustomUltraTable from "../../../components/CustomUltraTable";
import { AppDispatch } from "../../../store";
import { useDispatch } from "react-redux";
import { showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { GetSiteConfirmationUseCase } from "../../../../domain/useCases/SiteSampling/GetSiteConfirmation.UseCase";
import React from "react";

interface SiteSamplingDetailsProps {
    navigation: any;
    route: {
        params: {
            siteSampling: GetSiteSamplingListDataEntities;
        };
    };
}


const SiteSamplingDetails: React.FC<SiteSamplingDetailsProps> = ({ navigation, route }) => {
    const dispatch = useDispatch<AppDispatch>();
    const { siteSampling } = route.params;
    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [siteSamplingDetailData, setSiteSamplingDetailData] = useState<GetSiteSamplingDtlsDataEntities[]>([]);

    const siteSamplingDetailRepository = new SiteSamplingRepository();
    const siteSamplingDetailUseCase = new GetSiteSamplingDetailUseCase(siteSamplingDetailRepository);
    const siteConfirmationRepository = new SiteSamplingRepository();
    const siteConfirmationUseCase = new GetSiteConfirmationUseCase(siteConfirmationRepository);

    const siteSamplingDetail = async () => {
        try {
            setIsLoadingApi(true);
            const data: I_Get_Site_Sampling_Dtls_Request = {
                Samp_Id: siteSampling.SampId,
            };
            const res: I_Get_Site_Sampling_Dtls_Response = await siteSamplingDetailUseCase.execute(
                data,
            );

            if (res.isValideUser === 'Y') {
                if (res.NoOfRecord > 0) {
                    setSiteSamplingDetailData(res.data);
                } else {
                    setSiteSamplingDetailData([]);
                }
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoadingApi(false);
        }
    };
    const TABLE_COLUMNS = [
        {
            header: 'Product',
            dataKey: 'PrdDesc',
            width: 2,
            cellType: 'TEXT' as const,
        },
        {
            header: 'SKU',
            dataKey: 'SkuDesc',
            width: 2,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Action',
            dataKey: 'SkuApprvYn',
            width: 1.5,
            cellType: 'NUMBER' as const,
            renderCell: (item: IGetSiteSamplingDtlsDataProps) => (
                <View style={{ marginTop: -5, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'flex-end' }}>
                    {item.sku_apprv_yn.toLowerCase() === '' ? (
                        <CustomButton
                            title="Acknowledge"
                            onPress={() => showConfirmationAlert(item)}
                            paddingVertical={4}
                            paddingHorizontal={8}
                            fontSize={8}
                            disabled={false}
                            isAPICall={false}
                            radius={25}
                            type="Flat"
                            bgColor={Colors.GreenColor}
                            fontFamily={Fonts.PoppinsMedium}
                            useGradient={true}
                            gradientColors={[
                                Colors.GreenColor,
                                Colors.color_dark_green,
                            ]}
                        />
                    ) : item.sku_apprv_yn.toLowerCase() === 'y' ? (
                        <Text style={{ fontSize: 11, lineHeight: 20, fontFamily: Fonts.RobotoRegular, color: Colors.GreenColor }}>Approved</Text>
                    ) : (
                        <Text style={{ fontSize: 11, lineHeight: 20, fontFamily: Fonts.RobotoRegular, color: Colors.RedColor }}>Rejected</Text>
                    )}
                </View>
            ),
        },
    ];

    const showConfirmationAlert = async (data: IGetSiteSamplingDtlsDataProps) => {
        try {
            dispatch(
                showAlertWithCallbacks({
                    isVisible: true,
                    headerText: 'Acknowledgement',
                    subHeaderText: 'Are you sure to Acknowledge?',
                    confirmActionButtonText: 'Yes',
                    allowSkip: true,
                    skipButtonText: 'No',
                    iconName: 'alert',
                    onConfirm: () => {
                        siteConfirmation('Y', data);
                    },
                    onSkip: () => {
                        siteConfirmation('N', data);
                    }
                }) as any,
            );
        } catch (error) {

        }
    };

    const siteConfirmation = async (flag: string, data: IGetSiteSamplingDtlsDataProps) => {
        try {
            setIsLoadingApi(true);
            const siteConfirmationData: I_Get_Site_Confirmation_Request = {
                samp_id: siteSampling.SampId,
                site_id: data.site_id,
                painter_id: data.painter_code,
                sku_code: data.sku_code,
                apprv_yn: flag,
            };

            const res: I_Get_Site_Confirmation_Response = await siteConfirmationUseCase.execute(
                siteConfirmationData,
            );

            if (res.isValideUser === 'Y') {
                if (res.NoOfRecord > 0) {
                    CommonToastModel('success', res.Msg, 3000);
                    siteSamplingDetail();
                } else {
                    CommonToastModel('error', res.Msg, 3000);
                }
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoadingApi(false);
        }
    };

    useEffect(() => {
        if (siteSampling.SampId) {
            siteSamplingDetail();
        }
    }, [siteSampling]);

    return (
        <React.Fragment>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Site Sampling Details"
                height={100}
            />
            <ScrollView style={SiteSamplingStyle.mainContainer}>
                <View style={{ padding: 10 }}>
                    <CustomCards>
                        <LinearGradient
                            colors={[Colors.primary_shades_bg_3, Colors.primary_shades_bg_5]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={SiteSamplingStyle.gradientContainer}
                        >
                            <View style={SiteSamplingStyle.headerDetail}>
                                <View style={SiteSamplingStyle.titleContainer}>
                                    <FontAwesome5 name="building" size={18} color={Colors.full_white} style={SiteSamplingStyle.headerIcon} />
                                    <Text style={SiteSamplingStyle.name}>{siteSampling.SampDisplayId}</Text>
                                </View>
                                <View style={SiteSamplingStyle.statusBadge}>
                                    <Icon name="calendar-outline" size={16} color={Colors.full_white} style={SiteSamplingStyle.icon} />
                                    <Text style={SiteSamplingStyle.value} numberOfLines={1} ellipsizeMode="middle">{siteSampling.SampDate}</Text>
                                </View>

                            </View>
                        </LinearGradient>

                        <View style={SiteSamplingStyle.content}>
                            <View style={SiteSamplingStyle.singleLine}>
                                <Icon name="location-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                <Text style={SiteSamplingStyle.label}>Depot:</Text>
                                <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{siteSampling.DepotName}</Text>
                            </View>
                            <View style={SiteSamplingStyle.singleLine}>
                                <Icon name="business-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                <Text style={SiteSamplingStyle.label}>Dealer:</Text>
                                <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }}>{siteSampling.DealerName}</Text>
                            </View>
                            <View style={SiteSamplingStyle.singleLineColumn}>
                                <View style={SiteSamplingStyle.labelRow}>
                                    <Icon name="calendar-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                    <Text style={SiteSamplingStyle.label}>Planned By:</Text>
                                    <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }} numberOfLines={1} ellipsizeMode="middle">{siteSampling.PlannedBy}</Text>
                                </View>
                            </View>
                        </View>
                    </CustomCards>

                    <View style={{ marginTop: 5 }}>
                        {isLoadingApi ? (
                            Array.from({ length: 2 }).map((_, index) => (
                                <View key={index} style={{ padding: 10 }}>
                                    <ShimmerCard />
                                </View>
                            ))
                        ) : siteSamplingDetailData.length === 0 ? (
                            <NoDataFound isApiCall={true} />
                        ) : (
                            <CustomCards >
                                <View style={SiteSamplingStyle.headerDetail}>
                                    <View style={SiteSamplingStyle.titleContainer}>
                                        <FontAwesome5 name="building" size={18} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.headerIcon} />
                                        <Text style={{ ...SiteSamplingStyle.name, color: Colors.primary_shades_bg_7 }}>{siteSampling.SampDisplayId}</Text>
                                    </View>
                                    <View style={SiteSamplingStyle.statusBadge}>
                                        <Icon name="calendar-outline" size={16} color={Colors.primary_shades_bg_7} style={SiteSamplingStyle.icon} />
                                        <Text style={{ ...SiteSamplingStyle.value, color: Colors.primary_shades_bg_7 }} numberOfLines={1} ellipsizeMode="middle">{siteSampling.SampDate}</Text>
                                    </View>

                                </View>
                                <CustomUltraTable
                                    data={siteSamplingDetailData}
                                    columns={TABLE_COLUMNS}
                                    fontSize={10}
                                    autoAdjustRowHeight={true}
                                />
                                {/* </LinearGradient> */}
                            </CustomCards>
                        )}
                    </View>
                </View>
            </ScrollView>
        </React.Fragment>

    )
};

export default SiteSamplingDetails;