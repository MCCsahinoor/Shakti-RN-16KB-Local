import { ScrollView, Text, View } from "react-native";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import CustomCards from "../../../components/CustomCards";
import { SiteSamplingStyle } from "../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import { useEffect, useState } from "react";
import { MasterPainterDataProps } from "../../../../domain/entities/MasterPainter/MasterPainterData";
import PainterInfoCard from "./Components/PainterInfoCard";
import ShimmerCard from "../../Miscellaneous/IdeaLeads/Components/ShimmerCard";
import { PainterIdeaLinkListEntity } from "../../../../domain/entities/Painter/PainterDetails.entities";
import NoDataFound from "../../../components/NoDataFound";
import { PaintersRepository } from "../../../../infrastructure/repositories/Painters/painters.repositories";
import { PainterIdeaLinkReqUseCase } from "../../../../domain/useCases/Painters/PainterIdeaLinkReqUseCase";
import { I_PainterIdeaLinkList_Request, I_PainterIdeaLinkList_Response } from "../../../../domain/repositories/IPaintersRepository";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { PainterLinkedIdeaProps } from "../../../../infrastructure/repositories/Painters/Painter.interface";



const PainterLinkedIdea = ({ navigation, route }: any) => {
    const { item }: { item: MasterPainterDataProps } = route.params;
    const [dataToShowInHeader, setDataToShowInHeader] = useState<PainterLinkedIdeaProps[]>([]);
    const [dataToShowAsList, setDataToShowAsList] = useState<PainterLinkedIdeaProps[]>([]);

    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const [painterLinkedIdeaList, setPainterLinkedIdeaList] = useState<PainterIdeaLinkListEntity[]>([]);

    const painterLinkedIdeaRepository = new PaintersRepository();
    const painterLinkedIdeaUseCase = new PainterIdeaLinkReqUseCase(painterLinkedIdeaRepository);

    useEffect(() => {
        setDataToShowInHeader([
            {
                label: 'Depot',
                value: item.depot_code ?? '-',
                displayType: 'show',
                icon: 'business-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Name',
                value: item.painter_name ?? '-',
                displayType: 'show',
                icon: 'person-outline',
                showHeaderLabel: false,
            },
            {
                label: 'Painter Mobile No.',
                value: item.painter_mobile ?? '-',
                displayType: 'numberMasking',
                icon: 'call-outline',
                showHeaderLabel: false,
            }
        ]);
    }, [item]);

    const painterLinkedIdea = async () => {
        try {
            setIsLoadingApi(true);
            const data: I_PainterIdeaLinkList_Request = {
                painterCode: item.painter_code,
            };
            const res: I_PainterIdeaLinkList_Response = await painterLinkedIdeaUseCase.execute(
                data,
            );

            if (res.ValidUserYN === 'Y') {
                if (res.NoOfRecord > 0) {
                    setPainterLinkedIdeaList(res.data);
                } else {
                    setPainterLinkedIdeaList([]);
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
        if (painterLinkedIdeaList.length > 0) {
            painterLinkedIdeaList.forEach((item) => {
                setDataToShowAsList((prev) => [{
                    label: 'Idea Type',
                    value: item.IdeaType ?? '-',
                    displayType: 'card-header',
                    icon: 'bulb-outline',
                    showHeaderLabel: true,
                }, {
                    label: 'Depot',
                    value: item.DepotName ?? '-',
                    displayType: 'show',
                    icon: 'business-outline',
                    showHeaderLabel: false,
                }, {
                    label: 'Idea Mobile',
                    value: item.MobileNumber ?? '-',
                    displayType: 'numberMasking',
                    icon: 'call-outline',
                    showHeaderLabel: false,
                }, {
                    label: 'Firm Name',
                    value: item.IdeaNameOfFirm ?? '-',
                    displayType: 'show',
                    icon: 'briefcase-outline',
                    showHeaderLabel: false,
                }, {
                    label: 'Registration Status',
                    value: item.RegistrationStatus ?? '-',
                    displayType: 'show',
                    icon: 'checkmark-circle-outline',
                    showHeaderLabel: false,
                }]);
            });
        }
    }, [painterLinkedIdeaList]);

    useEffect(() => {
        if (item.painter_code) {
            painterLinkedIdea();
        }
    }, [item]);
    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Linked Idea"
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
                        ) : painterLinkedIdeaList.length === 0 ? (
                            <NoDataFound isApiCall={true} />
                        ) : (
                            <PainterInfoCard infoData={dataToShowAsList} />
                        )}
                    </View>
                </View>
            </ScrollView>
        </>
    )
}

export default PainterLinkedIdea;