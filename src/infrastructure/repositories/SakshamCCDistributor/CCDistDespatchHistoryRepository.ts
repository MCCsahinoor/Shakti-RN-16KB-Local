import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  ICCDistDespatchHistoryRepository,
  IDespatchGetDetailParams,
  IDespatchGetHistoryParams,
  IMappingGetListParams,
} from '../../../domain/repositories/ICCDistDespatchHistoryRepository';
import {CCDistDespatchHistoryResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistDespatchHistoryResponse.entities';
import {CCDistMappingListResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistMappingListResponse.entities';
import {CCDistDespatchDetailResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistDespatchDetailResponse.entities';

interface ICCDistDespatchHistoryResponse {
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

export class CCDistDespatchHistoryRepository
  implements ICCDistDespatchHistoryRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async MappingGetList(
    params: IMappingGetListParams,
  ): Promise<CCDistMappingListResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistDespatchHistoryResponse>(
      ALL_ENDPOINTS.MappingGetList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistMappingListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistMappingListResponse([]);
    }

    return new CCDistMappingListResponse(res.data.Ds);
  }

  async DespatchGetHistory(
    params: IDespatchGetHistoryParams,
  ): Promise<CCDistDespatchHistoryResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistDespatchHistoryResponse>(
      ALL_ENDPOINTS.DespatchGetHistory,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistDespatchHistoryResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistDespatchHistoryResponse([]);
    }

    return new CCDistDespatchHistoryResponse(res.data.Ds);
  }

  async DespatchGetDetail(
    params: IDespatchGetDetailParams,
  ): Promise<CCDistDespatchDetailResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistDespatchHistoryResponse>(
      ALL_ENDPOINTS.DespatchGetDetail,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistDespatchDetailResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistDespatchDetailResponse([]);
    }
    return new CCDistDespatchDetailResponse(res.data.Ds);
  }
}
