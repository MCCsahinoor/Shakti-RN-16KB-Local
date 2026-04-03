import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  IGetOrderEntryDiscountDetailParams,
  IGetOrderEntryDiscountValidateParams,
  IOrderEntryDiscountInsertUpdateParams,
  ISakshamDiscountRepository,
} from '../../../domain/repositories/ISakshamDiscountRepository';
import {OrderEntryDiscountDetailResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountDetailResponse.entities';
import {OrderEntryDiscountValidateResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryDiscountValidateResponse.entities';
import {getHeaders} from '../../services/network/network';

interface IBillingInfoResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamDiscountRepository implements ISakshamDiscountRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async getOrderEntryDiscountValidate(
    params: IGetOrderEntryDiscountValidateParams,
  ): Promise<OrderEntryDiscountValidateResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.OrderEntryDiscountValidate,
      {params},
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderEntryDiscountValidateResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderEntryDiscountValidateResponse([]);
    }

    return new OrderEntryDiscountValidateResponse(res.data.Ds);
  }

  async getOrderEntryDiscountDetail(
    params: IGetOrderEntryDiscountDetailParams,
  ): Promise<OrderEntryDiscountDetailResponse> {
    const res = await this.privateHttp.get<IBillingInfoResponse>(
      ALL_ENDPOINTS.GetOrderEntryDiscountDetailt,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderEntryDiscountDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderEntryDiscountDetailResponse([]);
    }

    return new OrderEntryDiscountDetailResponse(res.data.Ds);
  }

  async orderEntryDiscountInsertUpdate(
    params: IOrderEntryDiscountInsertUpdateParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.OrderEntryDiscountInsertUpdate,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
