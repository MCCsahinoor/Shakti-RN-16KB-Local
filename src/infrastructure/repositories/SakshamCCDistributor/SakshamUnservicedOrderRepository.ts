import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  IInvoiceUnservicedOrdersParams,
  IInvoiceUnservicedRetailersParams,
  IInvoiceUpdateNoServiceParams,
  IOrderEntryInvoiceValidateParams,
  ISakshamInvoiceInsertUpdateParams,
  ISakshamUnservicedOrderRepository,
} from '../../../domain/repositories/ISakshamUnservicedOrderRepository';
import {InvoiceUnservicedRetailerListResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedRetailerListResponse.entities';
import {OrderEntryInvoiceValidateResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryInvoiceValidateResponse.entities';
import {InvoiceUnservicedOrdersResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceUnservicedOrdersResponse.entities';
import {getHeaders} from '../../services/network/network';

interface ISakshamUnservicedOrderApiResponse {
  Msg: {
    en: string;
  };
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamUnservicedOrderRepository
  implements ISakshamUnservicedOrderRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async InvoiceUnservicedRetailers(
    params: IInvoiceUnservicedRetailersParams,
  ): Promise<InvoiceUnservicedRetailerListResponse> {
    const res = await this.privateHttp.get<ISakshamUnservicedOrderApiResponse>(
      ALL_ENDPOINTS.InvoiceUnservicedRetailers,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceUnservicedRetailerListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceUnservicedRetailerListResponse([]);
    }

    return new InvoiceUnservicedRetailerListResponse(res.data.Ds);
  }

  async InvoiceUnservicedOrders(
    params: IInvoiceUnservicedOrdersParams,
  ): Promise<InvoiceUnservicedOrdersResponse> {
    const res = await this.privateHttp.get<ISakshamUnservicedOrderApiResponse>(
      ALL_ENDPOINTS.InvoiceUnservicedOrders,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceUnservicedOrdersResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceUnservicedOrdersResponse([]);
    }

    return new InvoiceUnservicedOrdersResponse(res.data.Ds);
  }

  async SakshamInvoiceInsertUpdate(
    params: ISakshamInvoiceInsertUpdateParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<ISakshamUnservicedOrderApiResponse>(
      ALL_ENDPOINTS.SakshamInvoiceInsertUpdate,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async InvoiceUpdateNoService(
    params: IInvoiceUpdateNoServiceParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<ISakshamUnservicedOrderApiResponse>(
      ALL_ENDPOINTS.InvoiceUpdateNoService,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async OrderEntryInvoiceValidate(
    params: IOrderEntryInvoiceValidateParams,
  ): Promise<OrderEntryInvoiceValidateResponse> {
    const res = await this.privateHttp.get<ISakshamUnservicedOrderApiResponse>(
      ALL_ENDPOINTS.OrderEntryInvoiceValidate,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderEntryInvoiceValidateResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderEntryInvoiceValidateResponse([]);
    }

    return new OrderEntryInvoiceValidateResponse(res.data.Ds);
  }
}
