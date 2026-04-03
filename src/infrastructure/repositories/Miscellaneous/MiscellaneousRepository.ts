import {GetLOVData} from '../../../domain/entities/Miscellaneous/ContractorTerm/GetLov/GetLOVData';
import {GetPaymentTermListVrData} from '../../../domain/entities/Miscellaneous/ContractorTerm/GetPaymentTermListVr/GetPaymentTermListVrData';
import {GetUrbanLeadOrderData} from '../../../domain/entities/Miscellaneous/UrbanOrder/GetUrbanLeadOrderData';
import {GetUrbanLeadOrderDtlsData} from '../../../domain/entities/Miscellaneous/UrbanOrder/GetUrbanLeadOrderDtlsData';
import {UrbanSiteApprovalResponse} from '../../../domain/entities/Miscellaneous/UrbanSiteApproval/UrbanSiteApprovalResponse.entities';
import {IdeaApprovalResponse} from '../../../domain/entities/Miscellaneous/IdeaApproval/IdeaApprovalResponse.entities';
import {I_User_Details_Store} from '../../../domain/repositories/IAuthRepository';
import {DeviceInfo} from '../../../domain/repositories/IdeviceInfoRepository';
import {
  I_Get_Idea_Approval_Dtls_Request,
  I_Get_Idea_Lead_List_Request,
  I_Get_Payment_Term_List_Vr,
  I_Get_Urban_Lead_Order_Dtls_Request,
  I_Get_Urban_Lead_Order_List_Request,
  I_Get_Urban_Site_Approval_Dtls_Request,
  I_InsertUpdateIdeaApprovReject_Request,
  I_InsertUpdateUrbanSiteApprovReject_Request,
  I_Status_Update_Request,
  I_Status_Update_Response,
  I_Urban_Lead_Order_Confirmation_Request,
  I_Urban_Lead_Order_Confirmation_Response,
  IMiscellaneousRepository,
} from '../../../domain/repositories/IMiscellaneousRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import LocalStorageHelper from '../../adopter/localStorage/LocalStorageHelper';
import {getHeaders} from '../../services/network/network';
import {
  I_Status_Update,
  I_Urban_Lead_Order_Confirmation,
} from './MiscellaneousRepository.interface';

interface IBillingInfoResponse {
  Msg?: {en: string};
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class MiscellaneousRepository implements IMiscellaneousRepository {
  private readonly privateHttp: PrivateHTTP;
  private readonly deviceInfo: DeviceInfo | null;
  private readonly token: string;
  private readonly userDetails: any;

  constructor() {
    this.deviceInfo = LocalStorageHelper.get(
      'deviceInfo',
      'object',
    ) as DeviceInfo | null;
    this.token = LocalStorageHelper.get('UserToken', 'string') as string;
    this.userDetails = LocalStorageHelper.get<I_User_Details_Store>(
      'UserDetails',
      'object',
    );
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetLOV(): Promise<any> {
    const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetLOV);
    const LovData = res.data.Ds[0].Value || [];
    return {
      data: LovData.map((item: any) => new GetLOVData(item)),
    };
  }
  async GetPaymentTermListVr1(
    paymentTermListVrData: I_Get_Payment_Term_List_Vr,
  ): Promise<any> {
    const formattedData = {
      ...paymentTermListVrData,
    };
    const headers = {
      uuid: this.deviceInfo?.uuid || '',
      token: this.token,
      userid: this.userDetails?.UserId || '',
    };
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetPaymentTermListVr1,
      {
        params: formattedData,
        headers,
      },
    );
    const PaymentTermListData = res.data.Ds[0].Value || [];
    return {
      data: PaymentTermListData.map(
        (item: any) => new GetPaymentTermListVrData(item),
      ),
    };
  }

  async StatusUpdate(
    credentials: I_Status_Update_Request,
  ): Promise<I_Status_Update_Response> {
    const data = {
      ...credentials,
      UUID: this.deviceInfo?.uuid || '',
      Token: this.token || '',
      UserId: this.userDetails?.userId || '',
    };
    const res = await this.privateHttp.post<I_Status_Update>(
      ALL_ENDPOINTS.StatusUpdate,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null,
    };
  }

  async GetUrbanLeadOrderList(
    params: I_Get_Urban_Lead_Order_List_Request,
  ): Promise<any> {
    console.log('params', params);
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetUrbanLeadOrderList,
      {
        params,
      },
    );
    const UrbanOrderListData = res.data.Ds[0].Value;
    console.log('UrbanOrderListData', UrbanOrderListData);
    return {
      data: UrbanOrderListData.map(
        (item: any) => new GetUrbanLeadOrderData(item),
      ),
    };
  }
  async GetUrbanLeadOrderDtls(
    urbanOrderDtlsData: I_Get_Urban_Lead_Order_Dtls_Request,
  ): Promise<any> {
    const formattedData = {
      ...urbanOrderDtlsData,
    };
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetUrbanLeadOrderDtls,
      {
        params: formattedData,
      },
    );
    const UrbanOrderDetailsData = res.data.Ds[1].Value;
    const dlrAcceptYn = res?.data?.Ds[0]?.Value[0]?.dlr_accept_yn || '';
    return {
      dlr_accept_yn: dlrAcceptYn,
      data: UrbanOrderDetailsData.map(
        (item: any) => new GetUrbanLeadOrderDtlsData(item),
      ),
    };
  }

  async UrbanLeadOrderConfirmation(
    credentials: I_Urban_Lead_Order_Confirmation_Request,
  ): Promise<I_Urban_Lead_Order_Confirmation_Response> {
    const data = {
      ...credentials,
      UUID: this.deviceInfo?.uuid || '',
      Token: this.token || '',
      UserId: this.userDetails?.userId || '',
    };
    const res = await this.privateHttp.post<I_Urban_Lead_Order_Confirmation>(
      ALL_ENDPOINTS.UrbanLeadOrderConfirmation,
      data,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null,
    };
  }

  async GetUrbanSiteApprovalDtls(
    params: I_Get_Urban_Site_Approval_Dtls_Request,
  ): Promise<UrbanSiteApprovalResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetUrbanSiteApprovalDtls,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new UrbanSiteApprovalResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new UrbanSiteApprovalResponse([]);
    }

    return new UrbanSiteApprovalResponse(res.data.Ds);
  }

  async InsertUpdateUrbanSiteApprovReject(
    params: I_InsertUpdateUrbanSiteApprovReject_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.InsertUpdateUrbanSiteApprovReject,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async GetIdeaApprovalDtls(
    params: I_Get_Idea_Approval_Dtls_Request,
  ): Promise<IdeaApprovalResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetIdeaSiteApprovalDtls,
      {params},
    );

    if (
      !res?.data ||
      !res.data.Ds ||
      !Array.isArray(res.data.Ds) ||
      res.data.Ds.length === 0
    ) {
      return new IdeaApprovalResponse([]);
    }

    return new IdeaApprovalResponse(res.data.Ds);
  }

  async InsertUpdateIdeaApprovReject(
    params: I_InsertUpdateIdeaApprovReject_Request,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.InsertUpdateIdeaSiteApprovReject,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
