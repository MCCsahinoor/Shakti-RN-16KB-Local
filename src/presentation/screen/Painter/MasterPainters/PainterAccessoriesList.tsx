import { Text, View } from "react-native";
import { MasterPainterDataProps } from "../../../../domain/entities/MasterPainter/MasterPainterData";
import { useEffect, useState } from "react";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { ScrollView } from "react-native-gesture-handler";
import { SiteSamplingStyle } from "../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import PainterInfoCard from "./Components/PainterInfoCard";
import { PainterLinkedIdeaProps } from "../../../../infrastructure/repositories/Painters/Painter.interface";
import NoDataFound from "../../../components/NoDataFound";
import ShimmerCard from "../../Miscellaneous/IdeaLeads/Components/ShimmerCard";
import { AccessoriesReqListEntity } from "../../../../domain/entities/Painter/PainterDetails.entities";
import { PaintersRepository } from "../../../../infrastructure/repositories/Painters/painters.repositories";
import { PainterAccessoriesReqUseCase } from "../../../../domain/useCases/Painters/PainterAccessoriesReqUseCase";
import { I_AccessoriesReqList_Request, I_AccessoriesReqList_Response } from "../../../../domain/repositories/IPaintersRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import moment from "moment";

const PainterAccessoriesList = ({ navigation, route }: any) => {
    const { item }: { item: MasterPainterDataProps } = route.params;
    const [dataToShowInHeader, setDataToShowInHeader] = useState<PainterLinkedIdeaProps[]>([]);
    const [dataToShowAsList, setDataToShowAsList] = useState<PainterLinkedIdeaProps[]>([]);
    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [painterAccessoriesList, setPainterAccessoriesList] = useState<AccessoriesReqListEntity[]>([]);
    const painterAccessoriesRepository = new PaintersRepository();
    const painterAccessoriesUseCase = new PainterAccessoriesReqUseCase(painterAccessoriesRepository);

    const painterAccessories = async () => {
        try {
            setIsLoadingApi(true);
            const data: I_AccessoriesReqList_Request = {
                painterGuid: item.painter_guid, // "c1c95875-4461-e711-a9c4-5cf3fc98cfec"
            };
            const res: I_AccessoriesReqList_Response = await painterAccessoriesUseCase.execute(
                data,
            );

            if (res.ValidUserYN === 'Y') {
                if (res.NoOfRecord > 0) {
                    setPainterAccessoriesList(res.data);
                } else {
                    setPainterAccessoriesList([]);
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
        if (painterAccessoriesList.length > 0) {
            painterAccessoriesList.forEach((item) => {
                setDataToShowAsList((prev) => [{
                    label: 'Dealer Name',
                    value: item.DealerName ?? '-',
                    displayType: 'card-header',
                    icon: 'business',
                    showHeaderLabel: false,
                }, {
                    label: 'Requisition Id',
                    value: item.ReqId ?? '-',
                    displayType: 'show',
                    icon: 'document-text',
                    showHeaderLabel: false,
                }, {
                    label: 'Accessories Type',
                    value: item.AccessoriesType ?? '-',
                    displayType: 'show',
                    icon: 'construct',
                    showHeaderLabel: false,
                }, {
                    label: 'Date Of Purchase',
                    value: moment(item.DateOfPurchase).format('DD/MM/YYYY') ?? '-',
                    displayType: 'show',
                    icon: 'calendar',
                    showHeaderLabel: false,
                }, {
                    label: 'Given Quantity',
                    value: item.Qty ?? '-',
                    displayType: 'show',
                    icon: 'cube',
                    showHeaderLabel: false,
                }, {
                    label: 'Approved Quantity',
                    value: item.ApprovedQty ?? '-',
                    displayType: 'show',
                    icon: 'checkmark-circle',
                    showHeaderLabel: false,
                }, {
                    label: 'Status',
                    value: item.Status ?? '-',
                    displayType: 'show',
                    icon: 'information-circle',
                    showHeaderLabel: false,
                }]);
            });
        }
    }, [painterAccessoriesList.length > 0]);

    useEffect(() => {
        if (item.painter_guid) {
            painterAccessories();
        }
    }, [item]);

    useEffect(() => {
        setDataToShowInHeader([
            {
                label: 'Dealer Name',
                value: item.dlr_dealer_name ?? '-',
                displayType: 'card-header',
                icon: 'business',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Name',
                value: item.painter_name ?? '-',
                displayType: 'show',
                icon: 'person',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Mobile No.',
                value: item.painter_mobile ?? '-',
                displayType: 'numberMasking',
                icon: 'call',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Active',
                value: item.painter_active ?? '-',
                displayType: 'show',
                icon: 'checkmark-circle',
                showHeaderLabel: false,
            },
        ]);
    }, [item]);

    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Painter Accessories List"
                height={100}
            />
            <ScrollView style={SiteSamplingStyle.mainContainer}>
                <View style={{ padding: 10 }}>
                    <PainterInfoCard infoData={dataToShowInHeader} />
                    <View style={{ marginTop: 5 }}>
                        {isLoadingApi ? (
                            Array.from({ length: 2 }).map((_, index) => (
                                <View key={index} style={{ padding: 10 }}>
                                    <ShimmerCard />
                                </View>
                            ))
                        ) : painterAccessoriesList.length === 0 ? (
                            <NoDataFound isApiCall={true} />
                        ) : (
                            <PainterInfoCard infoData={dataToShowAsList} />
                        )}
                    </View>
                </View>
            </ScrollView>
        </>

    )
};

export default PainterAccessoriesList;