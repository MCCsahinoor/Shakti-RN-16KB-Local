import { StyleSheet, View } from "react-native";
import { Colors } from "../../../theme/theme";
import React, { useEffect, useState } from "react";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import IdeaLeadCard from "./Components/IdeaLeadCard";
import RequisitionCard from "./Components/RequisitionCard";
import NoDataFound from "../../../components/NoDataFound";
import { IdeaLeadRepository } from "../../../../infrastructure/repositories/IdeaLead/IdeaLeadRepository";
import { LeadMaterialListUseCase } from "../../../../domain/useCases/IdeaLeads/LeadMaterialList.useCase";
import { GetIdeaLeadListData } from "../../../../domain/entities/IdeaLeads/GetIdeaLeadListData";
import { I_Get_Lead_Material_List_Request, I_Get_Lead_Material_List_Response } from "../../../../domain/repositories/IIdeaLeadRepository";
import { IGetLeadMaterialListData } from "../../../../domain/entities/IdeaLeads/GetLeadMaterialListData.entities";
import { ScrollView } from "react-native-gesture-handler";
import CustomShimmerEffect from "../../../components/CustomShimmerEffect";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { COMMON_APP_ROUTE_NAME } from "../../../routes/CommonAppRoutes";

const ideaLeadListRepository = new IdeaLeadRepository();
const LeadMaterialList = new LeadMaterialListUseCase(ideaLeadListRepository);

interface IdeaLeadMRListProps {
    navigation: any;
    route: {
        params: {
            ideaLead: GetIdeaLeadListData;
        };
    };
}

const IdeaLeadMRList: React.FC<IdeaLeadMRListProps> = ({ navigation, route }) => {

    const { ideaLead } = route.params;
    const [leadMaterialListData, setLeadMaterialListData] = useState<IGetLeadMaterialListData[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        GetLeadMaterialList(ideaLead.LeadId)
    }, [ideaLead]);


    const GetLeadMaterialList = async (LeadId: string) => {
        try {
            setIsLoading(true);
            const params: I_Get_Lead_Material_List_Request = {
                LeadId: LeadId,
            };
            const res: I_Get_Lead_Material_List_Response = await LeadMaterialList.execute(params);
            if (res.NoOfRecord > 0) {
                setLeadMaterialListData(res.data);
            } else {
                setLeadMaterialListData([]);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsLoading(false);
        }
    };

    const goToDetails = (item: IGetLeadMaterialListData) => {
        navigation.navigate(COMMON_APP_ROUTE_NAME.MRApprovalDetails, { ideaLead: ideaLead, itemData: item });
    };

    return (
        <View style={styles.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="MR Approval"
                height={100}
            />
            <IdeaLeadCard item={ideaLead} />
            <ScrollView>
                {isLoading ? (
                    <View style={{ padding: 10 }}>
                        <CustomShimmerEffect count={5} height={80} width="100%" borderRadius={8} />
                    </View>
                ) : (
                    <React.Fragment>
                        {leadMaterialListData.length > 0 ? (
                            leadMaterialListData.map((item, index) => (
                                <RequisitionCard
                                    key={item.lmm_id || index}
                                    item={item}
                                    index={index}
                                    goToDetails={() => goToDetails(item)}
                                />
                            ))
                        ) : (
                            <NoDataFound isApiCall={true} />
                        )}
                    </React.Fragment>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: Colors.pageBackground,
    }
});

export default IdeaLeadMRList;
