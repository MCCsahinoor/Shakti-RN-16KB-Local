import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {RetailerStockListResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerStockListResponse.entities';
import {RetailerStockDetailsResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerStockDetailsResponse.entities';
import {
  IGetDetailParams,
  IGetRetailerListVr1Params,
  ISakshamRetailerStockRepository,
} from '../../../domain/repositories/ISakshamRetailerStockRepository';

interface IRetailerApiResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamRetailerStockRepository
  implements ISakshamRetailerStockRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async GetRetailerListVr1(
    params: IGetRetailerListVr1Params,
  ): Promise<RetailerStockListResponse> {
    const res = await this.privateHttp.get<IRetailerApiResponse>(
      ALL_ENDPOINTS.GetRetailerListVr1,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new RetailerStockListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new RetailerStockListResponse([]);
    }

    return new RetailerStockListResponse(res.data.Ds);
  }

  async GetDetail(
    params: IGetDetailParams,
  ): Promise<RetailerStockDetailsResponse> {
    const res = await this.privateHttp.get<IRetailerApiResponse>(
      ALL_ENDPOINTS.GetDetail,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new RetailerStockDetailsResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new RetailerStockDetailsResponse([]);
    }

    return new RetailerStockDetailsResponse(res.data.Ds);
  }
}
