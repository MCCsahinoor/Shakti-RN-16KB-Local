
import { DisplaySchemeSlotListData } from "../../../domain/entities/Schemes/DisplayContent/DisplaySchemeSlotListData";
import { DisplaySchemeListData } from "../../../domain/entities/Schemes/DisplayScheme/DisplaySchemeListData";
import { FlexMonitoringDealerFlexDtlsData } from "../../../domain/entities/Schemes/FlexMonitoring/FlexMonitoringDealerFlexDtlsData";
import { FlexMonitoringDealerFlexListData } from "../../../domain/entities/Schemes/FlexMonitoring/FlexMonitoringDealerFlexListData";
import { PLCGetPainterListData } from "../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPainterListData";
import { PLCGetPntrProdListData } from "../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetPntrProdListData";
import { PLCGetSchemeListData } from "../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchemeListData";
import { PLCGetSchmProdListData } from "../../../domain/entities/Schemes/PainterLiftingConfirmation/PLCGetSchmProdListData";
import { SchemeListData } from "../../../domain/entities/Schemes/SchemeDocs/SchemeListData";
import { I_User_Details_Store } from "../../../domain/repositories/IAuthRepository";
import { DeviceInfo } from "../../../domain/repositories/IdeviceInfoRepository";
import { I_Delete_Display_Scheme_Image_Request, I_Display_Scheme_List_Request, I_Display_Scheme_Slot_List_Request, I_FlexMonitoringDealerFlexDtls_Request, I_FlexMonitoringDealerFlexList_Request, I_Insert_Update_Display_Scheme_Image_Request, I_Insert_Update_Display_Scheme_Image_Response, I_PLC_Get_Painter_List_Request, I_PLC_Get_Pntr_Prod_List_Request, I_PLC_Get_Scheme_List_Request, I_PLC_Get_Schm_Prod_List_Request, I_PLC_Submit_Pntr_Prod_Request, I_SchemeList_Request, I_SubmitFlexMonitoringFlexConfirmation_Request, I_SubmitFlexMonitoringFlexConfirmation_Response, ISchemeListRepository } from "../../../domain/repositories/ISchemesRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import LocalStorageHelper from "../../adopter/localStorage/LocalStorageHelper";
import { CREATE_FORMDATA, getHeaders } from "../../services/network/network";
import { I_InsertUpdateDisplaySchemeImage } from "./SchemeListRepository.interface";

export class SchemeListRepository implements ISchemeListRepository {

  private readonly privateHttp: PrivateHTTP;
  private readonly deviceInfo: any;
  private readonly token: any;
  private readonly userDetails: any;

  constructor() {
    this.deviceInfo = LocalStorageHelper.get('deviceInfo', 'object') as DeviceInfo | null;
    this.token = LocalStorageHelper.get('UserToken', 'string') as string | "";
    this.userDetails = LocalStorageHelper.get<I_User_Details_Store>('UserDetails', 'object');
    this.privateHttp = new PrivateHTTP({ allowHeaders: true });
  }

  async getSchemeList(schemeListdata: I_SchemeList_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetSchemeList_Vr1,
      { params: schemeListdata },
    );
    const schemeList = res.data?.Ds?.[0]?.Value || [];
    return {
      data: schemeList.map((item: any) => new SchemeListData(item)),
    };

  }

  async getDisplaySchemeList(
    req: I_Display_Scheme_List_Request
  ): Promise<{ data: DisplaySchemeListData[] }> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetDisplaySchemeList,
      { params: req },
    );

    const displaySchemeList = res.data?.Ds?.[0]?.Value || [];
    return {
      data: Array.isArray(displaySchemeList)
        ? displaySchemeList.map(item => new DisplaySchemeListData(item))
        : [],
    };
  }

  async getDisplaySchemeSlotList(
    req: I_Display_Scheme_Slot_List_Request
  ): Promise<{ data: DisplaySchemeSlotListData[] }> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetDisplaySchemeSlotListVr1,
      { params: req },
    );

    const displaySchemeSlotListData = res.data?.Ds?.[0]?.Value || [];
    return {
      data: Array.isArray(displaySchemeSlotListData)
        ? displaySchemeSlotListData.map(item => new DisplaySchemeSlotListData(item))
        : [],
    };
  }
  async InsertUpdateDisplaySchemeImage(
    credentials: I_Insert_Update_Display_Scheme_Image_Request
  ): Promise<I_Insert_Update_Display_Scheme_Image_Response> {
    // const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const data = {
      ...credentials,
      'UUID': this.deviceInfo?.uuid || '',
      'Token': this.token || '',
      'UserId': this.userDetails?.userId || ''
    }
    const res = await this.privateHttp.post<I_InsertUpdateDisplaySchemeImage>(
      ALL_ENDPOINTS.InsertUpdateDisplaySchemeImageVr1,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },);
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null
    };
  }

  async DeleteDisplaySchemeImage(
    credentials: I_Delete_Display_Scheme_Image_Request
  ): Promise<I_Insert_Update_Display_Scheme_Image_Response> {
    // const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const data = {
      ...credentials,
      'UUID': this.deviceInfo?.uuid || '',
      'Token': this.token || '',
      'UserId': this.userDetails?.userId || ''
    }
    const res = await this.privateHttp.post<I_InsertUpdateDisplaySchemeImage>(
      ALL_ENDPOINTS.DeleteDisplaySchemeImage,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },);
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null
    };
  }
  async PLCGetSchemeList(pLCGetSchemeListData: I_PLC_Get_Scheme_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.PLCGetSchemeList,
      { params: pLCGetSchemeListData },
    );
    const pLCGetSchemeList = res.data?.Ds?.[0]?.Value || [];
    return {
      data: pLCGetSchemeList.map((item: any) => new PLCGetSchemeListData(item)),
    };
  }
  async PLCGetPainterList(pLCGetPainterListData: I_PLC_Get_Painter_List_Request): Promise<any> {
    //const formData = pLCGetPainterListData ? CREATE_FORMDATA(pLCGetPainterListData) : null;
    const data = {
      ...pLCGetPainterListData,
      'UUID': this.deviceInfo?.uuid || '',
      'Token': this.token || '',
      'UserId': this.userDetails?.userId || ''
    }
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.PLCGetPainterList,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },);
    const pLCGetPainterList = res.data?.Ds?.[0]?.Value || [];
    return {
      data: pLCGetPainterList.map((item: any) => new PLCGetPainterListData(item)),
    };

  }

  async PLCGetPntrProdList(pLCGetPntrProdListData: I_PLC_Get_Pntr_Prod_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.PLCGetPntrProdList,
      { params: pLCGetPntrProdListData },
    );
    const pLCGetPntrProdList = res.data?.Ds?.[0]?.Value || [];
    return {
      pntrProductData: pLCGetPntrProdList.map((item: any) => new PLCGetPntrProdListData(item)),
    };
  }

  async PLCGetSchmProdList(PLCGetSchemeProdListData: I_PLC_Get_Schm_Prod_List_Request): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.PLCGetSchmProdList,
      { params: PLCGetSchemeProdListData },
    );
    const pLCGetSchmProdList = res.data?.Ds?.[0]?.Value || [];
    return {
      pntrProductData: pLCGetSchmProdList.map((item: any) => new PLCGetSchmProdListData(item)),
    };
  }

  async PLCSubmitPntrProd(
    credentials: I_PLC_Submit_Pntr_Prod_Request
  ): Promise<I_Insert_Update_Display_Scheme_Image_Response> {
    // const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const data = {
      ...credentials,
      'UUID': this.deviceInfo?.uuid || '',
      'Token': this.token || '',
      'UserId': this.userDetails?.userId || ''
    }
    const res = await this.privateHttp.post<I_InsertUpdateDisplaySchemeImage>(
      ALL_ENDPOINTS.PLCSubmitPntrProd,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },);
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null
    };
  }


  async GetFlexMonitoringDealerFlexList(
    req: I_FlexMonitoringDealerFlexList_Request
  ): Promise<{ data: FlexMonitoringDealerFlexListData[] }> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetFlexMonitoringDealerFlexList,

    );

    const flexMonitoringDealerFlexList = res.data?.Ds?.[0]?.Value || [];
    return {
      data: Array.isArray(flexMonitoringDealerFlexList)
        ? flexMonitoringDealerFlexList.map(item => new FlexMonitoringDealerFlexListData(item))
        : [],
    };
  }

  async GetFlexMonitoringDealerFlexDtls(
    req: I_FlexMonitoringDealerFlexDtls_Request
  ): Promise<{
    flexData: FlexMonitoringDealerFlexDtlsData[];
    dealerData: FlexMonitoringDealerFlexListData[];
  }> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetFlexMonitoringDealerFlexDtls,
      null,
      { params: req, ...getHeaders() },
    );

    const flexMonitoringDealerFlexDtls = res.data?.Ds?.[1]?.Value || [];
    const flexMonitoringDealerDtls = res.data?.Ds?.[0]?.Value || [];

    return {
      flexData: Array.isArray(flexMonitoringDealerFlexDtls)
        ? flexMonitoringDealerFlexDtls.map(
          item => new FlexMonitoringDealerFlexDtlsData(item)
        )
        : [],

      dealerData: Array.isArray(flexMonitoringDealerDtls)
        ? flexMonitoringDealerDtls.map(
          item => new FlexMonitoringDealerFlexListData(item)
        )
        : [],
    };
  }

  async SubmitFlexMonitoringFlexConfirmation(
    req: I_SubmitFlexMonitoringFlexConfirmation_Request
  ): Promise<I_SubmitFlexMonitoringFlexConfirmation_Response> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.SubmitFlexMonitoringFlexConfirmation,
      null,
      { params: req, ...getHeaders() },
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null
    };
  }



}