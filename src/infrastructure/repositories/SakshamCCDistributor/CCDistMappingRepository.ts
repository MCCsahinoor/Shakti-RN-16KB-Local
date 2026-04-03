import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  ICCDistMappingAppAccessUpdateParams,
  ICCDistMappingGetDepotParams,
  ICCDistMappingGetDetailParams,
  ICCDistMappingInsertUpdateParams,
  ICCDistMappingRepository,
  ICCDistMappingResendCredentialsParams,
  ICCDistMappingSubDealerDeactivateParams,
} from '../../../domain/repositories/ICCDistMappingRepository';
import {CCDistDepotListResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistDepotListResponse.entities';
import {CCDistMappingDetailResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistMappingDetailResponse.entities';

interface ICCDistMappingResponse {
  Msg: {
    en: string;
  };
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

export class CCDistMappingRepository implements ICCDistMappingRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async MappingGetDepot(
    params: ICCDistMappingGetDepotParams,
  ): Promise<CCDistDepotListResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.MappingGetDepot,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistDepotListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistDepotListResponse([]);
    }

    return new CCDistDepotListResponse(res.data.Ds);
  }

  async MappingInsertUpdate(
    params: ICCDistMappingInsertUpdateParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.MappingInsertUpdate,
      formData,
      {
        headers: {'Content-Type': 'multipart/form-data'},
        ...getHeaders(),
      },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async MappingGetDetail(
    params: ICCDistMappingGetDetailParams,
  ): Promise<CCDistMappingDetailResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.MappingGetDetail,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistMappingDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistMappingDetailResponse([]);
    }

    return new CCDistMappingDetailResponse(res.data.Ds);
  }

  async AppAccessUpdate(
    params: ICCDistMappingAppAccessUpdateParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.AppAccessUpdate,
      formData,
      {
        headers: {'Content-Type': 'multipart/form-data'},
        ...getHeaders(),
      },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async ResendCredentials(
    params: ICCDistMappingResendCredentialsParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.ResendCredentials,
      formData,
      {
        headers: {'Content-Type': 'multipart/form-data'},
        ...getHeaders(),
      },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async SubDealerDeactivate(
    params: ICCDistMappingSubDealerDeactivateParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistMappingResponse>(
      ALL_ENDPOINTS.SubDealerDeactivate,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
