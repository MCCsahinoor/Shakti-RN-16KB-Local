export interface I_SchemeList_Request {
  UserId: string;
  Yr: string;
  Mnth: string;
  StartEnd: string;
  selectDlr: string
}
export interface I_Display_Scheme_List_Request {
  dealer_code: string;
}

export interface I_Display_Scheme_Slot_List_Request {
  Dlr_Code: string;
  scheme_id: string;
}
export interface I_Insert_Update_Display_Scheme_Image_Request {
  Dlr_Code: string;
  slot_id: string;
  img: string;
}
export interface I_Delete_Display_Scheme_Image_Request {
  img_upload_id: any;
}
export interface I_Insert_Update_Display_Scheme_Image_Response {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
  data: any
}
export interface I_PLC_Get_Scheme_List_Request {
  Yr: string,
  Mnth: string,
  StartEnd: string,
  selectDlr: string
}
export interface I_PLC_Get_Painter_List_Request {
  schemeId: string,
  selectDlr: string,
  status: string,
}

export interface I_PLC_Get_Pntr_Prod_List_Request {
  schemeId: string,
  selectDlr: string,
  pntrGuid: string,
}

export interface I_PLC_Get_Schm_Prod_List_Request {
  schemeId: string,
  selectDlr: string,
  pntrGuid: string,
  prodCode: string
}
export interface I_PLC_Submit_Pntr_Prod_Request {
  schemeId: string,
  selectDlr: string,
  pntrGuid: string,
  prodCode: string,
  totalVol: number,
  reqstVol: number,
  approvedVol: number,
  rejectedVol: number,
}
export interface I_FlexMonitoringDealerFlexList_Request {
  UserId: string;
}
export interface I_FlexMonitoringDealerFlexDtls_Request {
  DepotCode: string;
  SchemeCode: string;
  FlexCode: string;
}
export interface I_SubmitFlexMonitoringFlexConfirmation_Request {
  DepotCode: string;
  SchemeCode: string;
  FlexCode: string;
  ConfirmYn: string;
}

export interface I_SubmitFlexMonitoringFlexConfirmation_Response {
  NoOfRecord: number,
  Msg: string,
  ValidUserYN: string,
  data: any
}

export interface ISchemeListRepository {
  getSchemeList(data: I_SchemeList_Request): Promise<any>;
  getDisplaySchemeList(data: I_Display_Scheme_List_Request): Promise<any>
  getDisplaySchemeSlotList(data: I_Display_Scheme_Slot_List_Request): Promise<any>
  InsertUpdateDisplaySchemeImage(data: I_Insert_Update_Display_Scheme_Image_Request): Promise<I_Insert_Update_Display_Scheme_Image_Response>;
  DeleteDisplaySchemeImage(data: I_Delete_Display_Scheme_Image_Request): Promise<I_Insert_Update_Display_Scheme_Image_Response>;
  PLCGetSchemeList(data: I_PLC_Get_Scheme_List_Request): Promise<any>
  PLCGetPainterList(data: I_PLC_Get_Painter_List_Request): Promise<any>
  PLCGetPntrProdList(data: I_PLC_Get_Pntr_Prod_List_Request): Promise<any>
  PLCGetSchmProdList(data: I_PLC_Get_Schm_Prod_List_Request): Promise<any>
  PLCSubmitPntrProd(data: I_PLC_Submit_Pntr_Prod_Request): Promise<I_Insert_Update_Display_Scheme_Image_Response>;
  GetFlexMonitoringDealerFlexList(data: I_FlexMonitoringDealerFlexList_Request): Promise<any>;
  GetFlexMonitoringDealerFlexDtls(data: I_FlexMonitoringDealerFlexDtls_Request): Promise<any>;
  SubmitFlexMonitoringFlexConfirmation(data: I_SubmitFlexMonitoringFlexConfirmation_Request): Promise<I_SubmitFlexMonitoringFlexConfirmation_Response>;

}