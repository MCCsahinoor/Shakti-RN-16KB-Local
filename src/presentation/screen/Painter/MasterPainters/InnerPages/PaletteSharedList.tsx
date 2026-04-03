import { useEffect, useState } from "react";
import { View, Text, ScrollView } from "react-native";
import { I_PainterColorAppDetails_Request, I_PainterColorAppDetails_Response } from "../../../../../domain/repositories/IPaintersRepository";
import { PaintersRepository } from "../../../../../infrastructure/repositories/Painters/painters.repositories";
import { PainterColorAppReqUseCase } from "../../../../../domain/useCases/Painters/PainterColorAppReqUseCase";
import { PainterColorAppDetailsEntity } from "../../../../../domain/entities/Painter/PainterDetails.entities";
import { CommonToastModel } from "../../../../utils/ToastMessageModel";
import { MasterPainterDataProps } from "../../../../../domain/entities/MasterPainter/MasterPainterData";
import { PainterLinkedIdeaProps } from "../../../../../infrastructure/repositories/Painters/Painter.interface";
import CustomInnerPageHeader from "../../../../components/Header/CustomInnerPageHeader";
import { SiteSamplingStyle } from "../../../Miscellaneous/SiteSampling/SiteSamplingStyle";
import PainterInfoCard from "../Components/PainterInfoCard";
import ShimmerCard from "../../../Miscellaneous/IdeaLeads/Components/ShimmerCard";
import NoDataFound from "../../../../components/NoDataFound";
import CustomUltraTable from "../../../../components/CustomUltraTable";

const PaletteSharedList = ({ navigation, route }: any) => {
    const { item }: { item: MasterPainterDataProps } = route.params;
    const [dataToShowInHeader, setDataToShowInHeader] = useState<PainterLinkedIdeaProps[]>([]);

    const [isLoadingApi, setIsLoadingApi] = useState(false);
    const painterColorAppRepository = new PaintersRepository();
    const painterColorAppUseCase = new PainterColorAppReqUseCase(painterColorAppRepository);
    const [painterColorAppList, setPainterColorAppList] = useState<PainterColorAppDetailsEntity[]>([]);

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
                label: 'Painter Mobile',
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

    const painterColorApp = async () => {
        try {
            setIsLoadingApi(true);
            const data: I_PainterColorAppDetails_Request = {
                PainterMobile: item.painter_mobile,
            };

            const res: I_PainterColorAppDetails_Response = await painterColorAppUseCase.execute(
                data,
            );

            if (res.ValidUserYN === 'Y') {
                if (res.NoOfRecord > 0) {
                    setPainterColorAppList(res.data);
                } else {
                    setPainterColorAppList([]);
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
            header: 'Mobile No.',
            dataKey: 'SenderMobileNumber',
            width: 1.2,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Shared Date',
            dataKey: 'SharedDate',
            width: 1.5,
            cellType: 'TEXT' as const,
        },
        {
            header: 'Shared Color Pallete',
            dataKey: 'SharedColorPallete',
            width: 2.5,
            cellType: 'TEXT' as const,
        },
    ];
  
    useEffect(() => {
        if (item.painter_mobile) {
            painterColorApp();
        }
    }, [item]);

    return (
        <>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="Palette Shared List"
                height={100}
            />
            <ScrollView style={SiteSamplingStyle.mainContainer}>
                <View style={{ padding: 10 }}>
                    <PainterInfoCard infoData={dataToShowInHeader} />
                    <View style={{ marginTop: 5 }}>
                        {isLoadingApi ? (
                            Array.from({ length: 2 }).map((_, index) => (
                                <View key={index}>
                                    <ShimmerCard />
                                </View>
                            ))
                        ) : painterColorAppList.length === 0 ? (
                            <NoDataFound isApiCall={true} />
                        ) : (
                            <CustomUltraTable
                                data={painterColorAppList}
                                columns={TABLE_COLUMNS}
                                fontSize={10}
                                autoAdjustRowHeight={true}
                            />
                        )}
                    </View>
                </View>
            </ScrollView>
        </>
    )
}

export default PaletteSharedList; 