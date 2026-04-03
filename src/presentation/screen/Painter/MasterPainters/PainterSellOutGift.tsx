import { View, ScrollView } from "react-native";
import { MasterPainterDataPropsWithFinYear } from "../../../../domain/entities/MasterPainter/MasterPainterData";
import { SiteSamplingStyle } from "../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import PainterInfoCard from "./Components/PainterInfoCard";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { PainterLinkedIdeaProps } from "../../../../infrastructure/repositories/Painters/Painter.interface";
import { useEffect, useRef, useState } from "react";
import { I_PainterSellout_Gift_Request, I_PainterSellOut_Gift_Response } from "../../../../domain/repositories/IPaintersRepository";
import { PainterSellOutGiftReqUseCase } from "../../../../domain/useCases/Painters/PainterSellOutGiftReqUseCase";
import { PaintersRepository } from "../../../../infrastructure/repositories/Painters/painters.repositories";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { PainterSelloutGiftEntity } from "../../../../domain/entities/Painter/PainterDetails.entities";
import ShimmerCard from "../../Miscellaneous/IdeaLeads/Components/ShimmerCard";
import NoDataFound from "../../../components/NoDataFound";
import CustomUltraTable from "../../../components/CustomUltraTable";
import ViewShot from "react-native-view-shot";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { Colors } from "../../../theme/theme";
import Share from 'react-native-share';


const PainterSellOutGift = ({ navigation, route }: any) => {
    const itemDetail: MasterPainterDataPropsWithFinYear = route.params;
    const [dataToShowInHeader, setDataToShowInHeader] = useState<PainterLinkedIdeaProps[]>([]);
    const painterSelloutGiftRepo = new PaintersRepository();
    const painterAccessoriesUseCase = new PainterSellOutGiftReqUseCase(painterSelloutGiftRepo);
    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [painterSelloutGiftList, setPainterSelloutGiftList] = useState<PainterSelloutGiftEntity[]>([]);
    const ref = useRef<ViewShot>(null);


    const painterSellOutGift = async () => {
        try {
            setIsLoadingApi(true);
            const data: I_PainterSellout_Gift_Request = {
                painterCode: itemDetail.painter_code ?? '', //CONT-0000069
                finYear: itemDetail.fin_year ?? '', //2324
            };
            const res: I_PainterSellOut_Gift_Response = await painterAccessoriesUseCase.execute(
                data,
            );

            if (res.ValidUserYN === 'Y') {
                if (res.NoOfRecord > 0) {
                    setPainterSelloutGiftList(res.data);
                } else {
                    setPainterSelloutGiftList([]);
                    CommonToastModel('error', res.Msg, 3000);
                    console.log('res 1', res);

                }
            } else {
                CommonToastModel('error', res.Msg, 3000);
                console.log('res 2', res);

            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
            console.log('res 3', error);

        } finally {
            setIsLoadingApi(false);
        }
    };

    const TABLE_COLUMNS = [
        {
            header: `Scheme (FY-${itemDetail.fin_year})`,
            dataKey: 'SchemeId',
            width: 3,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Gift',
            dataKey: 'GiftDesc',
            width: 2,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Qty',
            dataKey: 'GiftQty',
            width: 1,
            cellType: 'NUMBER' as const,
        },
        {
            header: 'Status',
            dataKey: 'Status',
            width: 1,
            cellType: 'TEXT' as const,
        },
    ];

    const onCaptureScreenshot = async () => {
        try {
            if (ref.current && ref.current.capture) {
                const uri = await ref.current.capture();
                shareContent(uri);
            } else {
                CommonToastModel('error', 'Unable to capture screenshot. Please try again.', 8000);
            }
        } catch (error) {
            CommonToastModel('error', 'Failed to capture screenshot. Please try again.', 8000);
        }
    };

    const shareContent = async (uri: any) => {
        const shareOptions = {
            message: 'Painter Sell Out Gift Details',
            url: uri,
        };
        await Share.open(shareOptions).then((res) => {
            console.log(res);
        }).catch((err) => {
            err && console.log(err);
            CommonToastModel('error', err.error.response.data.errorMessage ?? 'Something went wrong! Please try again sometime.', 8000);
        });
    };

    useEffect(() => {
        setDataToShowInHeader([
            {
                label: 'Dealer Name',
                value: itemDetail.dlr_dealer_name ?? '-',
                displayType: 'card-header',
                icon: 'business-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Type',
                value: itemDetail.painter_type ?? '-',
                displayType: 'show',
                icon: 'person-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Mobile',
                value: itemDetail.painter_mobile ?? '-',
                displayType: 'numberMasking',
                icon: 'call-outline',
                showHeaderLabel: false,
            },
            {
                label: 'KC Name',
                value: itemDetail.kc_name ?? '-',
                displayType: 'show',
                icon: 'person-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Active',
                value: itemDetail.painter_active ?? '-',
                displayType: 'show',
                icon: 'checkmark-circle-outline',
                showHeaderLabel: false,
            }
        ]);

        if (itemDetail?.painter_code) {
            painterSellOutGift();
        }

    }, [itemDetail]);

    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Gift"
                height={100}
            />
            <ScrollView style={SiteSamplingStyle.mainContainer}>
                <ViewShot ref={ref} options={{ fileName: "Painter-Sellout-Gift", format: "jpg", quality: 1 }}>
                    <View style={{ padding: 10 }}>
                        {dataToShowInHeader.length > 0 && (
                            <PainterInfoCard infoData={dataToShowInHeader} />
                        )}
                        <View style={{ marginTop: 5 }}>
                            {isLoadingApi ? (
                                Array.from({ length: 2 }).map((_, index) => (
                                    <View key={index} style={{ padding: 10 }}>
                                        <ShimmerCard />
                                    </View>
                                ))
                            ) : painterSelloutGiftList.length === 0 ? (
                                <NoDataFound isApiCall={true} />
                            ) : (
                                <CustomUltraTable
                                    data={painterSelloutGiftList}
                                    columns={TABLE_COLUMNS}
                                    fontSize={10}
                                    autoAdjustRowHeight={true}
                                />
                            )}
                        </View>
                    </View>
                </ViewShot>
            </ScrollView>
            {painterSelloutGiftList.length > 0 && (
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
            )}
        </>
    )
}

export default PainterSellOutGift;