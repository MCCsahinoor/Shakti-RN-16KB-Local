import {
  IGetStockReceiptDetailParams,
  IGetStockReceiptListParams,
  IGetStockReceiptMRUpdateParams,
  ISakshamStockReceiptRepository,
} from '../../../domain/repositories/ISakshamStockReceiptRepository';
import {RetailerInvoiceListResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerInvoiceListResponse.entities';
import {RetailerInvoiceGetDetailResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerInvoiceGetDetailResponse.entities';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {getHeaders} from '../../services/network/network';

interface IStockReceiptApiResponse {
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

export class SakshamStockReceiptRepository
  implements ISakshamStockReceiptRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async RetailerInvoiceList(
    params: IGetStockReceiptListParams,
  ): Promise<RetailerInvoiceListResponse> {
    const res = await this.privateHttp.get<IStockReceiptApiResponse>(
      ALL_ENDPOINTS.RetailerInvoiceList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new RetailerInvoiceListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new RetailerInvoiceListResponse([]);
    }

    return new RetailerInvoiceListResponse(res.data.Ds);
  }

  async RetailerInvoiceGetDetail(
    params: IGetStockReceiptDetailParams,
  ): Promise<RetailerInvoiceGetDetailResponse> {
    const res = await this.privateHttp.get<IStockReceiptApiResponse>(
      ALL_ENDPOINTS.RetailerInvoiceGetDetail,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new RetailerInvoiceGetDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new RetailerInvoiceGetDetailResponse([]);
    }

    return new RetailerInvoiceGetDetailResponse(res.data.Ds);
  }

  async RetailerInvoiceMRUpdate(
    params: IGetStockReceiptMRUpdateParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<IStockReceiptApiResponse>(
      ALL_ENDPOINTS.RetailerInvoiceMRUpdate,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
