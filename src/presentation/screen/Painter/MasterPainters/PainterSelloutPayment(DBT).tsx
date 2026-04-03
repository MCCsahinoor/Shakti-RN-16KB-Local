import { useEffect, useRef, useState } from "react";
import { PainterLinkedIdeaProps } from "../../../../infrastructure/repositories/Painters/Painter.interface";
import { PaintersRepository } from "../../../../infrastructure/repositories/Painters/painters.repositories";
import { BankDetailsEntity, PainterSelloutPaymentEntity } from "../../../../domain/entities/Painter/PainterDetails.entities";
import { MasterPainterDataPropsWithFinYear } from "../../../../domain/entities/MasterPainter/MasterPainterData";
import { PainterSelloutPaymentReqUseCase } from "../../../../domain/useCases/Painters/PainterSelloutPaymentReqUseCase";
import { I_PainterSellout_Gift_Request, I_PainterSellout_Payment_Response } from "../../../../domain/repositories/IPaintersRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { Colors } from "../../../theme/theme";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { SiteSamplingStyle } from "../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import { ScrollView, Text } from "react-native";
import { View } from "react-native";
import ViewShot from "react-native-view-shot";
import PainterInfoCard from "./Components/PainterInfoCard";
import ShimmerCard from "../../Miscellaneous/IdeaLeads/Components/ShimmerCard";
import NoDataFound from "../../../components/NoDataFound";
import CustomUltraTable from "../../../components/CustomUltraTable";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import Share from 'react-native-share';

const PainterSelloutPayment = ({ navigation, route }: any) => {
    const item: MasterPainterDataPropsWithFinYear = route.params;
    const [dataToShowInHeader, setDataToShowInHeader] = useState<PainterLinkedIdeaProps[]>([]);
    const [dataToShowInList, setDataToShowInList] = useState<PainterLinkedIdeaProps[]>([]);
    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [isApiCall, setIsApiCall] = useState(false);
    const painterSelloutPaymentRepository = new PaintersRepository();
    const painterSelloutPaymentUseCase = new PainterSelloutPaymentReqUseCase(painterSelloutPaymentRepository);
    const [painterSelloutPaymentList, setPainterSelloutPaymentList] = useState<PainterSelloutPaymentEntity[]>([]);
    const [bankDetails, setBankDetails] = useState<BankDetailsEntity[]>([]);
    const [totalAmt, setTotalAmt] = useState<number>(0);
    const ref = useRef<ViewShot>(null);

    const painterSelloutPayment = async () => {
        try {
            setIsLoadingApi(true);
            setIsApiCall(true);
            const data: I_PainterSellout_Gift_Request = {
                painterCode: item.painter_code ?? '',
                finYear: item.fin_year ?? '',
                // painterCode: 'CONT-0000069',
                // finYear: '2324',
            };

            const res: I_PainterSellout_Payment_Response = await painterSelloutPaymentUseCase.execute(data);

            if (res.ValidUserYN === 'Y') {
                if (res.NoOfRecord > 0) {
                    setPainterSelloutPaymentList(res.paymentList);
                    setBankDetails(res.bankDetails);
                    if (res.paymentList.length > 0) {
                        res.paymentList.forEach((itm) => {
                            setTotalAmt((totalAmt + Number(itm.PVbtAmount)));
                        });
                        setHeaderData();
                    }
                } else {
                    setPainterSelloutPaymentList([]);
                    setBankDetails([]);
                }
            } else {
                CommonToastModel('error', res.Msg, 3000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 3000);
        } finally {
            setIsLoadingApi(false);
            setIsApiCall(false);
        }
    };

    const TABLE_COLUMNS_BANK_DETAILS = [
        {
            header: 'Bank Name',
            dataKey: 'BankName',
            width: 1,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Account No',
            dataKey: 'AccNo',
            width: 1,
            cellType: 'TEXT' as const,
        },
        {
            header: 'IFSC Code',
            dataKey: 'IFSCCode',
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

    const setHeaderData = () => {
        let localHeaderData: any[] = [];
        localHeaderData.push(
            {
                label: 'Dealer Name',
                value: item.dlr_dealer_name ?? '-',
                displayType: 'card-header',
                icon: 'business-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Type',
                value: item.painter_type ?? '-',
                displayType: 'show',
                icon: 'person-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Mobile',
                value: item.painter_mobile ?? '-',
                displayType: 'numberMasking',
                icon: 'call-outline',
                showHeaderLabel: false,
            },
            {
                label: 'KC Name',
                value: item.kc_name ?? '-',
                displayType: 'show',
                icon: 'person-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Active',
                value: item.painter_active ?? '-',
                displayType: 'show',
                icon: 'checkmark-circle-outline',
                showHeaderLabel: false,
            }
        );
        if (item.painter_active !== '') {
            localHeaderData.push({
                label: 'Total',
                value: totalAmt ? `₹ ${totalAmt}` : '0',
                displayType: 'show',
                icon: 'cash-outline',
                showHeaderLabel: false,
            })
        }
        setDataToShowInHeader(localHeaderData);
    }

    useEffect(() => {
        if (item?.painter_code) {
            painterSelloutPayment();
        }
    }, [item]);

    useEffect(() => {
        if (painterSelloutPaymentList.length > 0) {
            const listData: PainterLinkedIdeaProps[] = [];
            painterSelloutPaymentList.forEach((item) => {
                listData.push(
                    {
                        label: 'Payment Id',
                        value: item.PaymentId ?? '-',
                        displayType: 'card-header',
                        icon: 'bulb-outline',
                        showHeaderLabel: true,
                    },
                    {
                        label: 'Bank Transaction Id',
                        value: item.BankTrxId ?? '-',
                        displayType: 'show',
                        icon: 'business-outline',
                        showHeaderLabel: false,
                    },
                    {
                        label: 'Reward Amount',
                        value: item.PVbtAmount ? `₹ ${item.PVbtAmount}` : '-',
                        displayType: 'show',
                        icon: 'call-outline',
                        showHeaderLabel: false,
                    },
                    {
                        label: 'Tax Amount',
                        value: item.PTaxAmount ? `₹ ${item.PTaxAmount}` : '-',
                        displayType: 'show',
                        icon: 'briefcase-outline',
                        showHeaderLabel: false,
                    },
                    {
                        label: 'Net Amount',
                        value: item.PAmount ? `₹ ${item.PAmount}` : '-',
                        displayType: 'show',
                        icon: 'checkmark-circle-outline',
                        showHeaderLabel: false,
                    },
                    {
                        label: 'Status',
                        value: item.BankStatus ?? '-',
                        displayType: 'show',
                        icon: 'checkmark-circle-outline',
                        showHeaderLabel: false,
                    }
                );
            });
            setDataToShowInList(listData);
        }
    }, [painterSelloutPaymentList]);

    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="DBT"
                height={100}
            />
            <ScrollView style={SiteSamplingStyle.mainContainer}>
                <ViewShot ref={ref} options={{ fileName: "Painter-Sellout-DBT", format: "jpg", quality: 1 }}>
                    <View style={{ padding: 10, backgroundColor: Colors.pageBackground }}>
                        <View style={{ marginTop: 5 }}>
                            {isLoadingApi ? (
                                Array.from({ length: 2 }).map((_, index) => (
                                    <View key={index}>
                                        <ShimmerCard />
                                    </View>
                                ))
                            ) : painterSelloutPaymentList.length === 0 && bankDetails.length === 0 ? (
                                <NoDataFound isApiCall={isApiCall} />
                            ) : (
                                <>
                                    {dataToShowInHeader.length > 0 && (
                                        <View style={{ marginBottom: 10 }}>
                                            <PainterInfoCard infoData={dataToShowInHeader} />
                                        </View>
                                    )}
                                    {bankDetails.length > 0 && (
                                        <CustomUltraTable
                                            data={bankDetails}
                                            columns={TABLE_COLUMNS_BANK_DETAILS}
                                            fontSize={10}
                                            autoAdjustRowHeight={true}
                                        />
                                    )}
                                    {painterSelloutPaymentList.length > 0 && (
                                        <PainterInfoCard infoData={dataToShowInList} />
                                    )}

                                </>
                            )}
                        </View>
                    </View>
                </ViewShot>
            </ScrollView>
            {!isLoadingApi && painterSelloutPaymentList.length > 0 && (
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

export default PainterSelloutPayment;