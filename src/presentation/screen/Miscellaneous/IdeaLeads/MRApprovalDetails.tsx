import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Colors, Fonts } from "../../../theme/theme";
import React, { useEffect, useState } from "react";
import CustomInnerPageHeader from "../../../components/Header/CustomInnerPageHeader";
import { GetIdeaLeadListData } from "../../../../domain/entities/IdeaLeads/GetIdeaLeadListData";
import IdeaLeadCard from "./Components/IdeaLeadCard";
import { IdeaLeadRepository } from "../../../../infrastructure/repositories/IdeaLead/IdeaLeadRepository";
import { LeadMaterialDetailsUseCase } from "../../../../domain/useCases/IdeaLeads/LeadMaterialDetails.UseCase";
import { GetLeadMaterialListData, IGetLeadMaterialListData } from "../../../../domain/entities/IdeaLeads/GetLeadMaterialListData.entities";
import { CommonToastModel } from "../../../utils/ToastMessageModel";
import { I_Get_Lead_Material_Dtls_Request, I_Get_Lead_Material_Dtls_Res, I_Approve_Lead_Material_Request_Response, I_Approve_Lead_Material_Request, I_Get_Material_Req_Category_List_Response, I_Get_Material_Req_Group_List_Req, I_Get_Material_Req_Group_List_Response, I_Get_Material_Req_Pack_List_Req, I_Get_Material_Req_Pack_List_Response } from "../../../../domain/repositories/IIdeaLeadRepository";
import { LeadMaterialPackSizeData } from "../../../../domain/entities/IdeaLeads/LeadMaterialPackSize.entities";
import { ScrollView } from "react-native-gesture-handler";
import { TextInput } from "react-native";
import CustomSmallDropdown from "../../../components/AllInputs/CustomSmallDropdown";
import { IdeaLeadsStyle } from "./IdeaLeadsStyle/IdeaLeadsStyle.style";
import CustomButton from "../../../components/AllInputs/CustomButtons";
import { hideAlert, showAlertWithCallbacks } from "../../../store/reducers/alertSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store";
import { ApproveLeadMaterialRequestUseCase } from "../../../../domain/useCases/IdeaLeads/ApproveLeadMaterialRequest.useCase";
import SalesLoader from "../../Home/HomeComponents/loader/SalesLoader";
import CustomDropdown from "../../../components/AllInputs/CustomDropdown";
import CustomCards from "../../../components/CustomCards";
import { GetMaterialReqCategoryListUseCase } from "../../../../domain/useCases/IdeaLeads/MaterialReqCategoryList.useCase";
import { MaterialReqCategoryListEntities } from "../../../../domain/entities/IdeaLeads/MaterialReqCategoryList.entities";
import { GetMaterialReqGroupUseCase } from "../../../../domain/useCases/IdeaLeads/GetMaterialReqGroup.useCase";
import { MaterialReqGroupListEntities } from "../../../../domain/entities/IdeaLeads/MaterialReqGroupList.entities";
import { GetMaterialReqPackListUseCase } from "../../../../domain/useCases/IdeaLeads/MaterialReqPackList.useCase";
import { MaterialReqPackListEntities } from "../../../../domain/entities/IdeaLeads/MaterialReqPackList.entities";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const ideaLeadListRepository = new IdeaLeadRepository();
const LeadMaterialDetails = new LeadMaterialDetailsUseCase(ideaLeadListRepository);
const ApproveLeadMaterialRequest = new ApproveLeadMaterialRequestUseCase(ideaLeadListRepository);
const MaterialReqCategoryData = new GetMaterialReqCategoryListUseCase(ideaLeadListRepository);

interface MRApprovalDetailsProps {
    navigation: any;
    route: {
        params: {
            ideaLead: GetIdeaLeadListData;
            itemData: GetLeadMaterialListData;
        };
    };
}

interface ProcessedItem {
    selectedGroupName: string;
    asp: number;
    grp_code: string;
    selectedCatgName: string;
    cat_code: string;
    materialPackList: any[];
    nop: number;
    selectedPack: string;
    vol: number;
    val: number;
    aprv_asp: number;
    aprv_pkt: string;
    aprv_qty: number;
    asp_value: number;
    PackSizeCode?: string;
    [key: string]: any;
}

interface TotalData {
    propsd_vol: number;
    propsd_val: number;
    approved_vol: number;
    approved_val: number;
}

const MRApprovalDetails: React.FC<MRApprovalDetailsProps> = ({ navigation, route }) => {

    const { ideaLead, itemData } = route.params;


    const [LmmId, setLmmId] = useState<string>("");
    const [packArr, setPackArr] = useState<ProcessedItem[]>([]);
    const [total, setTotal] = useState<TotalData>({
        propsd_vol: 0,
        propsd_val: 0,
        approved_vol: 0,
        approved_val: 0
    });
    const dispatch = useDispatch<AppDispatch>();
    const [finalSubmitLoader, setFinalSubmitLoader] = useState<boolean>(false);
    const [isRMApproved, setIsRMApproved] = useState<boolean>(false);
    const [isApiCallingDetails, setIsApiCallingDetails] = useState<boolean>(false);
    const [categoryList, setCategoryList] = useState<MaterialReqCategoryListEntities[]>([]);
    const [categorySelected, setCategorySelected] = useState<MaterialReqCategoryListEntities | null>(null);
    const GetMaterialReqGroup = new GetMaterialReqGroupUseCase(ideaLeadListRepository);
    const [groupList, setGroupList] = useState<MaterialReqGroupListEntities[]>([]);
    const [brandSelected, setBrandSelected] = useState<MaterialReqGroupListEntities | null>(null);
    const [groupLoader, setGroupLoader] = useState<boolean>(false);
    const [categoryLoader, setCategoryLoader] = useState<boolean>(false);
    const GetMaterialReqPackList = new GetMaterialReqPackListUseCase(ideaLeadListRepository);
    const [packList, setPackList] = useState<MaterialReqPackListEntities[]>([]);
    const [isPackListLoader, setIsPackListLoader] = useState<boolean>(false);

    useEffect(() => {
        LeadMaterialDetail(itemData.LmmId)
        setLmmId(itemData.LmmId);
        setIsRMApproved(itemData.AprvYn === 'A');
        getMaterialReqCategoryList()
    }, [itemData]);

    const getMaterialReqCategoryList = async () => {
        try {
            setCategoryLoader(true);
            const res: I_Get_Material_Req_Category_List_Response = await MaterialReqCategoryData.execute();
            if (res.NoOfRecord > 0) {
                setCategoryList(res.data);
            } else {
                setCategoryList(res.data);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setCategoryLoader(false);
        }
    }

    const selectedCategory = async (data: any) => {
        setCategorySelected(data);
        getMaterialReq(data);
    }

    const getMaterialReq = async (data: MaterialReqCategoryListEntities) => {
        try {
            setGroupLoader(true);
            if (data && data.CategoryCode) {
                const res: I_Get_Material_Req_Group_List_Response = await GetMaterialReqGroup.execute({ CatCode: data.CategoryCode } as I_Get_Material_Req_Group_List_Req);
                if (res.NoOfRecord > 0) {
                    setGroupList(res.data);
                } else {
                    setGroupList([]);
                }
            } else {
                CommonToastModel('error', 'Failed to select category', 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message || 'Failed to fetch material requirements', 5000);
        } finally {
            setGroupLoader(false);
        }
    }

    const selectedBrand = async (data: any) => {
        setBrandSelected(data);
        getMaterialReqPackData(data);
    }

    const getMaterialReqPackData = async (data: any) => {
        try {
            if (data && categorySelected) {
                setIsPackListLoader(true);
                const mainData: I_Get_Material_Req_Pack_List_Req = {
                    CatCode: categorySelected.CategoryCode,
                    GrpCode: data.GroupCode
                }
                const res: I_Get_Material_Req_Pack_List_Response = await GetMaterialReqPackList.execute(mainData);
                if (res.NoOfRecord > 0) {
                    setPackList(res.data);
                } else {
                    setPackList([]);
                }
            } else {
                CommonToastModel('error', 'Failed to select brand or category', 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message || 'Failed to fetch material requirements', 5000);
        } finally {
            setIsPackListLoader(false);
        }
    }

    const addPack = () => {
        if (!categorySelected || categorySelected.CategoryCode === '') {
            CommonToastModel('error', 'Category selection is mandatory!', 5000);
            return false;
        }
        if (!brandSelected || brandSelected.GroupCode === 0) {
            CommonToastModel('error', 'Brand selection is mandatory!', 5000);
            return false;
        }

        const obj: ProcessedItem = {
            selectedGroupName: brandSelected.GroupDesc || '',
            asp: brandSelected.AspValue || 0,
            grp_code: brandSelected.GroupCode?.toString() || '',
            selectedCatgName: categorySelected.CategoryDesc || '',
            cat_code: categorySelected.CategoryCode || '',
            materialPackList: packList.map(pack => ({
                PackSizeCode: pack.PackCode,
                PackSizeDesc: pack.PackDesc,
                PackSizeAspValue: pack.PackAspValue,
                PackSizeCatCode: categorySelected.CategoryCode,
                PackSizeGrpCode: brandSelected.GroupCode
            })),
            nop: 0,
            vol: 0,
            val: 0,
            selectedPack: '',
            aprv_asp: brandSelected.AspValue || 0,
            aprv_pkt: '',
            aprv_qty: 0,
            asp_value: brandSelected.AspValue || 0
        };
        const updatedPackArr = [...packArr, obj];
        setPackArr(updatedPackArr);
        setCategorySelected(null);
        setBrandSelected(null);
        setGroupList([]);
        CalculateTotal(updatedPackArr);
    }



    const updateApprovalQuantity = (index: number, value: string) => {
        const updatedPackArr = [...packArr];
        updatedPackArr[index] = {
            ...updatedPackArr[index],
            aprv_qty: parseInt(value) || 0
        };
        setPackArr(updatedPackArr);
        CalculateTotal(updatedPackArr);
    };

    const updateApprovalPack = (index: number, packCode: string) => {
        const updatedPackArr = [...packArr];
        const selectedPack = updatedPackArr[index].materialPackList.find(pack => pack.PackSizeCode === packCode);
        // const PackSizeAspValue = updatedPackArr[index].aprv_asp; 
        updatedPackArr[index] = {
            ...updatedPackArr[index],
            aprv_pkt: selectedPack ? selectedPack.PackSizeCode : packCode,
            aprv_asp: updatedPackArr[index].aprv_asp === 0 ? selectedPack.PackSizeAspValue : updatedPackArr[index].aprv_asp
        };
        setPackArr(updatedPackArr);
        CalculateTotal(updatedPackArr);
    };

    const handlePackSelection = (index: number, selectedPack: any) => {
        const packCode = selectedPack.PackSizeCode;
        updateApprovalPack(index, packCode);
    };

    const CalculateTotal = (currentPackArr: ProcessedItem[] = packArr) => {
        let propsd_vol = 0;
        let propsd_val = 0;
        let approved_vol = 0;
        let approved_val = 0;

        currentPackArr.forEach((item) => {
            propsd_vol += item.vol || 0;
            propsd_val += item.val || 0;
            approved_vol += (item.aprv_qty || 0) * (parseFloat(item.aprv_pkt) || 0);
            approved_val += (item.aprv_qty || 0) * (item.aprv_asp || 0);
        });

        setTotal({
            propsd_vol,
            propsd_val,
            approved_vol,
            approved_val
        });
    };

    const LeadMaterialDetail = async (lmd_id: string) => {
        try {
            setIsApiCallingDetails(true);
            const params: I_Get_Lead_Material_Dtls_Request = {
                lmd_id: lmd_id,
            };
            const res: I_Get_Lead_Material_Dtls_Res = await LeadMaterialDetails.execute(params);
            if (res.NoOfRecord > 0) {
                const pkt_arr = res.MRPackSize as LeadMaterialPackSizeData[];
                const processedItems: ProcessedItem[] = [];

                res.MRProductDetails.forEach((item: any) => {
                    const temp_arr: LeadMaterialPackSizeData[] = [];
                    pkt_arr.forEach((item1: LeadMaterialPackSizeData) => {
                        if (item.grp_code == item1.PackSizeGrpCode) {
                            temp_arr.push(item1);
                        }
                    });

                    const processedItem: ProcessedItem = {
                        selectedGroupName: item.grp_desc,
                        asp: item.asp_value,
                        grp_code: item.grp_code,
                        selectedCatgName: item.cat_desc,
                        cat_code: item.cat_code,
                        materialPackList: temp_arr,
                        nop: item.quantity,
                        selectedPack: item.pkt_code,
                        vol: item.pkt_code * item.quantity,
                        val: item.asp_value * item.quantity,
                        aprv_asp: item.asp_value,
                        aprv_pkt: item.pkt_code,
                        aprv_qty: item.quantity,
                        asp_value: item.asp_value,
                        PackSizeCode: item.pkt_code,
                    };
                    processedItems.push(processedItem);
                });
                setPackArr(processedItems);
                CalculateTotal(processedItems);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setIsApiCallingDetails(false);
        }
    };

    const submitApproval = () => {
        const obj = {
            "lead_id": ideaLead.LeadId,
            "lmm_id": LmmId,
            "material_dtl": [] as any[]
        };

        let dtlValidMsg = '';
        packArr.filter((item, indx) => {
            let tmpVal = item.aprv_qty;
            if (Number(item.aprv_qty)) {
                tmpVal = Number("0");
            }
            if (item.aprv_qty <= 0) {
                dtlValidMsg = 'Enter a valid NOP for ' + item.selectedCatgName + ' - ' + item.selectedGroupName + '.';
                return false;
            }
            const _mrObject = {
                "srl_no": indx + 1,
                "cat_code": item.cat_code,
                "grp_code": item.grp_code,
                "pkt_code": item.selectedPack,
                "product": '',
                "quantity": item.nop,
                "aprv_yn": "A",
                "aprv_pkt": item.selectedPack,
                "aprv_qty": item.aprv_qty
            };
            obj.material_dtl.push(_mrObject);
            return true;
        });

        if (dtlValidMsg !== '') {
            CommonToastModel('error', dtlValidMsg, 5000);
            return false;
        }

        dispatch(
            showAlertWithCallbacks({
                isVisible: true,
                headerText: 'MR Approval',
                subHeaderText: 'Are you sure you want to submit the form?',
                confirmActionButtonText: 'Yes',
                skipButtonText: 'No',
                allowSkip: true,
                iconName: 'alert',
                onConfirm: () => {
                    onFinalSubmit(obj);
                },
                onSkip: () => {
                    dispatch(hideAlert());
                },
            }) as any,
        );
    }

    const onFinalSubmit = async (obj: any) => {
        try {
            const data: I_Approve_Lead_Material_Request = {
                "JsonData": JSON.stringify(obj)
            }
            setFinalSubmitLoader(true);
            const res: I_Approve_Lead_Material_Request_Response = await ApproveLeadMaterialRequest.execute(data);
            if (res.NoOfRecord > 0) {
                CommonToastModel('success', res.Msg, 5000);
                navigation.navigate('IdeaLeadMRList', { ideaLead: ideaLead });
            } else {
                CommonToastModel('error', res.Msg, 5000);
            }
        } catch (error: any) {
            CommonToastModel('error', error.message, 5000);
        } finally {
            setFinalSubmitLoader(false);
        }
    }



    return (
        <View style={IdeaLeadsStyle.mainContainer}>
            <CustomInnerPageHeader
                navigation={navigation}
                headerTitle="MR Approval Details"
                height={100}
            />
            <IdeaLeadCard item={ideaLead} />
            {isApiCallingDetails ? (
                <SalesLoader />
            ) : (
                <KeyboardAwareScrollView enableOnAndroid extraScrollHeight={0} resetScrollToCoords={{ x: 0, y: 0 }} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
                    <ScrollView contentContainerStyle={{ flex: 1 }} keyboardShouldPersistTaps="handled" style={IdeaLeadsStyle.container}>
                        {LmmId === '0' && (
                            <CustomCards>
                                <View style={{ padding: 5, position: 'relative', zIndex: 1 }}>
                                    <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10, width: '100%', justifyContent: 'space-between' }}>
                                        <View style={{ width: '48%' }}>
                                            <CustomDropdown
                                                label="Category"
                                                dataList={categoryList}
                                                selectedValue={categorySelected}
                                                setSelectedValue={(selectedValue) => selectedCategory(selectedValue)}
                                                lovValue="CategoryDesc"
                                                requiredStar={false}
                                                showLoaderContent={categoryLoader}
                                                readOnly={categoryLoader}
                                            />
                                        </View>
                                        <View style={{ width: '48%' }}>
                                            <CustomDropdown
                                                label="Brand"
                                                dataList={groupList}
                                                selectedValue={brandSelected}
                                                setSelectedValue={(value) => selectedBrand(value)}
                                                lovValue="GroupDesc"
                                                requiredStar={false}
                                                readOnly={groupLoader}
                                                showLoaderContent={groupLoader}
                                            />
                                        </View>
                                    </View>
                                    <CustomButton
                                        title="GO"
                                        onPress={() => addPack()}
                                        paddingVertical={8}
                                        paddingHorizontal={24}
                                        fontSize={14}
                                        disabled={isPackListLoader}
                                        isAPICall={isPackListLoader}
                                        radius={8}
                                        type="Flat"
                                        bgColor={Colors.primary_shades_bg_5}
                                        useGradient={true}
                                        gradientColors={[
                                            Colors.primary_shades_bg_2,
                                            Colors.primary_shades_bg_5,
                                        ]}
                                        iconName="search"
                                        iconFamily="FontAwesome"
                                        iconPosition="left"
                                    />
                                </View>
                            </CustomCards>
                        )}
                        {packArr.length > 0 && (
                            <View style={IdeaLeadsStyle.tableWrapper}>
                                <View style={IdeaLeadsStyle.tableHeader}>
                                    <Text style={[IdeaLeadsStyle.headerCell, IdeaLeadsStyle.packColumn]}>Pack</Text>
                                    <Text style={[IdeaLeadsStyle.headerCell, IdeaLeadsStyle.nopColumn]}>NOP</Text>
                                    <Text style={[IdeaLeadsStyle.headerCell, IdeaLeadsStyle.volColumn]}>Volume</Text>
                                    <Text style={[IdeaLeadsStyle.headerCell, IdeaLeadsStyle.valColumn]}>Value</Text>
                                </View>

                                {packArr.map((item, index) => (
                                    <View key={index} style={IdeaLeadsStyle.itemContainer}>
                                        {/* Category and Group Header */}
                                        <View style={IdeaLeadsStyle.categoryHeader}>
                                            <Text style={IdeaLeadsStyle.categoryText}>
                                                {item.selectedCatgName} - {item.selectedGroupName}
                                            </Text>
                                        </View>

                                        {/* Original Row */}
                                        <View style={IdeaLeadsStyle.tableRow}>
                                            <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.packColumn]}>
                                                <Text style={IdeaLeadsStyle.cellText}>
                                                    {item.materialPackList.find(pack => pack.PackSizeCode === item.selectedPack)?.PackSizeDesc || item.selectedPack}
                                                </Text>
                                            </View>
                                            <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.nopColumn]}>
                                                <Text style={IdeaLeadsStyle.cellText}>{item.nop}</Text>
                                            </View>
                                            <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.volColumn]}>
                                                <Text style={IdeaLeadsStyle.cellText}>{item.vol.toLocaleString()}</Text>
                                            </View>
                                            <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.valColumn]}>
                                                <Text style={IdeaLeadsStyle.cellText}>{item.val.toLocaleString()}</Text>
                                            </View>
                                        </View>

                                        {/* Approval Row - Only show if LMMId is not '0' */}
                                        {LmmId !== '0' && (
                                            <View style={[IdeaLeadsStyle.tableRow, IdeaLeadsStyle.approvalRow]}>
                                                <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.packColumn]}>
                                                    <View style={IdeaLeadsStyle.pickerContainer}>
                                                        <CustomSmallDropdown
                                                            label=""
                                                            dataList={item.materialPackList}
                                                            selectedValue={item.materialPackList.find(pack => pack.PackSizeCode === item.aprv_pkt) || null}
                                                            setSelectedValue={(selectedValue) => handlePackSelection(index, selectedValue)}
                                                            lovValue="PackSizeDesc"
                                                            requiredStar={false}
                                                            showLoaderContent={false}
                                                            readOnly={isRMApproved}
                                                        />
                                                    </View>
                                                </View>
                                                <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.nopColumn]}>
                                                    <TextInput
                                                        style={{ ...IdeaLeadsStyle.input, opacity: isRMApproved ? 0.5 : 1 }}
                                                        value={item.aprv_qty.toString()}
                                                        onChangeText={(value: string) => updateApprovalQuantity(index, value)}
                                                        keyboardType="numeric"
                                                        textAlign="center"
                                                        editable={!isRMApproved}
                                                    />
                                                </View>
                                                <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.volColumn]}>
                                                    <Text style={IdeaLeadsStyle.cellText}>
                                                        {((item.aprv_qty || 0) * (parseFloat(item.aprv_pkt) || 0)).toLocaleString()}
                                                    </Text>
                                                </View>
                                                <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.valColumn]}>
                                                    <Text style={IdeaLeadsStyle.cellText}>
                                                        {((item.aprv_qty || 0) * (item.aprv_asp || 0)).toLocaleString()}
                                                    </Text>
                                                </View>
                                            </View>
                                        )}
                                    </View>
                                ))}

                                {/* Total Row */}
                                <View style={IdeaLeadsStyle.itemContainer}>
                                    <View style={[IdeaLeadsStyle.tableRow, IdeaLeadsStyle.totalRow, { backgroundColor: Colors.primary_shades_bg_5, height: 30, borderTopWidth: 0 }]}>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.packColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>TOTAL</Text>
                                        </View>
                                    </View>
                                    <View style={[IdeaLeadsStyle.tableRow, IdeaLeadsStyle.totalRow, { backgroundColor: Colors.color_greenBlue, height: 30, borderTopWidth: 0 }]}>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.packColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>Proposed</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.nopColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>-</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.volColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>{total.propsd_vol.toLocaleString()}</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.valColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>{total.propsd_val.toLocaleString()}</Text>
                                        </View>
                                    </View>
                                    <View style={[IdeaLeadsStyle.tableRow, IdeaLeadsStyle.totalRow, { backgroundColor: Colors.color_greenBlue, height: 30, borderTopWidth: 0 }]}>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.packColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>Approved</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.nopColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>-</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.volColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>{total.approved_vol.toLocaleString()}</Text>
                                        </View>
                                        <View style={[IdeaLeadsStyle.cell, IdeaLeadsStyle.valColumn]}>
                                            <Text style={IdeaLeadsStyle.totalText}>{total.approved_val.toLocaleString()}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )}
                    </ScrollView>
                </KeyboardAwareScrollView>

            )}

            {packArr && packArr.length > 0 && !isRMApproved && (
                <CustomButton
                    title="SUBMIT"
                    onPress={() => submitApproval()}
                    isAPICall={finalSubmitLoader}
                    disabled={finalSubmitLoader}
                    radius={0}
                    fontSize={16}
                    paddingVertical={14}
                    paddingHorizontal={0}
                    type="Flat"
                    bgColor={Colors.primary_shades_bg_5}
                    useGradient={true}
                    gradientColors={[
                        Colors.primary_shades_bg_2,
                        Colors.primary_shades_bg_5,
                    ]}
                    iconName="send-o"
                    iconFamily="FontAwesome"
                    iconPosition="left"
                />
            )}
        </View>
    );
};

export default MRApprovalDetails;
