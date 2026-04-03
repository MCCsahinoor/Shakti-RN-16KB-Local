import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  IApproveMaterialReqParams,
  IGetMaterialReqDtlsParams,
  IGetMaterialReqListParams,
  IInfluencerSiteApprovalParams,
  IInfluencerSiteApprovalRepository,
  IInfluencerSiteApprovalStatusUpdateParams,
  ISiteMaterialReqApprovalParams,
} from '../../../domain/repositories/IInfluencerSiteApprovalRepository';
import {InfluencerSiteApprovalResponse} from '../../../domain/entities/InfluencerSiteApproval/InfluencerSiteApprovalResponse.entities';
import {SiteMaterialReqApprovalGetListResponse} from '../../../domain/entities/InfluencerSiteApproval/SiteMaterialReqApprovalGetListResponse.entities';
import {MaterialReqListResponse} from '../../../domain/entities/InfluencerSiteApproval/MaterialReqListResponse.entities';
import {MaterialReqDtlsResponse} from '../../../domain/entities/InfluencerSiteApproval/MaterialReqDtlsResponse.entities';

interface IInfluencerSiteApprovalResponse {
  Msg?: {en: string};
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  UsedToken: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class InfluencerSiteApprovalRepository
  implements IInfluencerSiteApprovalRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetInfluencerSiteApprovalList(
    params: IInfluencerSiteApprovalParams,
  ): Promise<InfluencerSiteApprovalResponse> {
    const res = await this.privateHttp.post<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.GetInfluencerSiteApprovalList,
      null,
      {params: params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InfluencerSiteApprovalResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InfluencerSiteApprovalResponse([]);
    }

    return new InfluencerSiteApprovalResponse(res.data.Ds);
  }

  async InfluencerSiteApprovalStatusUpdate(
    params: IInfluencerSiteApprovalStatusUpdateParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.InfluencerSiteApprovalStatusUpdate,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return {
        Msg: res?.data?.Msg?.en || '',
        ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
        NoOfRecord: res?.data?.NoOfRecord || 0,
      };
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return {
        Msg: res?.data?.Msg?.en || '',
        ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
        NoOfRecord: res?.data?.NoOfRecord || 0,
      };
    }

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async SiteMaterialReqApprovalGetList(
    params: ISiteMaterialReqApprovalParams,
  ): Promise<SiteMaterialReqApprovalGetListResponse> {
    const res = await this.privateHttp.get<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.SiteMaterialReqApprovalGetList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new SiteMaterialReqApprovalGetListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new SiteMaterialReqApprovalGetListResponse([]);
    }

    return new SiteMaterialReqApprovalGetListResponse(res.data.Ds);
  }

  async GetMaterialReqList(
    params: IGetMaterialReqListParams,
  ): Promise<MaterialReqListResponse> {
    const res = await this.privateHttp.get<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.GetMaterialReqList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new MaterialReqListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new MaterialReqListResponse([]);
    }

    return new MaterialReqListResponse(res.data.Ds);
  }

  async GetMaterialReqDtls(
    params: IGetMaterialReqDtlsParams,
  ): Promise<MaterialReqDtlsResponse> {
    const res = await this.privateHttp.get<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.GetMaterialReqDtls,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new MaterialReqDtlsResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new MaterialReqDtlsResponse([]);
    }

    return new MaterialReqDtlsResponse(res.data.Ds);
  }

  async GetMaterialReqCategoryList(): Promise<any> {
    const res = await this.privateHttp.get<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.GetMaterialReqCategoryList,
    );

    return res.data;
  }

  async ApproveMaterialReq(params: IApproveMaterialReqParams): Promise<any> {
    const res = await this.privateHttp.get<IInfluencerSiteApprovalResponse>(
      ALL_ENDPOINTS.ApproveMaterialReq,
      {params},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
