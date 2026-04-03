import {IChequeInventoryRepository} from '../../../domain/repositories/IChequeInventoryRepository';
import {
  IGetDlrListParams,
  IGetSiteListParams,
  IGetChqListParams,
} from '../../../domain/repositories/IChequeInventoryRepository';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {ChequeInventoryResponse} from '../../../domain/entities/AccountsWithBerger/ChequeInventoryResponse.entities';
import {SiteListResponse} from '../../../domain/entities/AccountsWithBerger/SiteListResponse.entities';
import {ChequeListResponse} from '../../../domain/entities/AccountsWithBerger/ChequeListResponse.entities';

interface IChequeInventoryResponse {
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

export class ChequeInventoryRepository implements IChequeInventoryRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetDlrList(
    credentials: IGetDlrListParams,
  ): Promise<ChequeInventoryResponse> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IChequeInventoryResponse>(
      ALL_ENDPOINTS.GetDlrList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    // If no response or invalid user, return empty response
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new ChequeInventoryResponse([]);
    }

    // If no Ds array or empty, return empty response
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new ChequeInventoryResponse([]);
    }

    return new ChequeInventoryResponse(res.data.Ds);
  }

  async GetSiteList(
    credentials: IGetSiteListParams,
  ): Promise<SiteListResponse> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IChequeInventoryResponse>(
      ALL_ENDPOINTS.GetSiteList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    // If no response or invalid user, return empty response
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new SiteListResponse([]);
    }

    // If no Ds array or empty, return empty response
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new SiteListResponse([]);
    }

    return new SiteListResponse(res.data.Ds);
  }

  async GetChqList(
    credentials: IGetChqListParams,
  ): Promise<ChequeListResponse> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IChequeInventoryResponse>(
      ALL_ENDPOINTS.GetChqList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    // If no response or invalid user, return empty response
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new ChequeListResponse([]);
    }

    // If no Ds array or empty, return empty response
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new ChequeListResponse([]);
    }

    return new ChequeListResponse(res.data.Ds);
  }
}
