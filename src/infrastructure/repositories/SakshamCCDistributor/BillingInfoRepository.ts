import {
  IBillingInfoRepository,
  IGetOrderEntryBillingInfoRetailerListParams,
  IGetOrderEntryBillingInfoDetailParams,
  IOrderEntryBillingInfoInsertUpdateParams,
  IOrderEntryBillingInfoValidateParams,
} from '../../../domain/repositories/IBillingInfoRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {BillingInfoRetailerListResponse} from '../../../domain/entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import {BillingInfoValidateResponse} from '../../../domain/entities/SakshamCCDistributor/BillingInfoValidateResponse.entities';
import {BillingInfoDetailResponse} from '../../../domain/entities/SakshamCCDistributor/BillingInfoDetailResponse.entities';
import {StateResponse} from '../../../domain/entities/SakshamCCDistributor/StateResponse.entities';
import {getHeaders} from '../../services/network/network';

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

export class BillingInfoRepository implements IBillingInfoRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async OrderEntryBillingInfoValidate(
    params: IOrderEntryBillingInfoValidateParams,
  ): Promise<BillingInfoValidateResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.OrderEntryBillingInfoValidate,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BillingInfoValidateResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BillingInfoValidateResponse([]);
    }

    return new BillingInfoValidateResponse(res.data.Ds);
  }

  async GetOrderEntryBillingInfoRetailerList(
    params: IGetOrderEntryBillingInfoRetailerListParams,
  ): Promise<BillingInfoRetailerListResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetOrderEntryBillingInfoRetailerList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BillingInfoRetailerListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BillingInfoRetailerListResponse([]);
    }

    return new BillingInfoRetailerListResponse(res.data.Ds);
  }

  async GetState(): Promise<StateResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetState,
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new StateResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new StateResponse([]);
    }

    return new StateResponse(res.data.Ds);
  }

  async GetOrderEntryBillingInfoDetail(
    params: IGetOrderEntryBillingInfoDetailParams,
  ): Promise<BillingInfoDetailResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetOrderEntryBillingInfoDetail,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BillingInfoDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BillingInfoDetailResponse([]);
    }

    return new BillingInfoDetailResponse(res.data.Ds);
  }

  async OrderEntryBillingInfoInsertUpdate(
    params: IOrderEntryBillingInfoInsertUpdateParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.OrderEntryBillingInfoInsertUpdate,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
