import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  IGetDistributorParams,
  IGetStockBrandListParams,
  IGetStockProductListParams,
  IInvoiceGetListParams,
  IInvoiceSearchSKUParams,
  IOrderConfirmationParams,
  ISakshamCreateInvoiceRepository,
  IShadeListParams,
  ISKUMultipleSearchParams,
  IDistOrderInsertParams,
  IGetStockPrdListParams,
  IGetStockShdListParams,
  IRetailerInsertUpdateParams,
  IGetInvoiceDetailsParams,
  IGetSakshamOrderListParams,
} from '../../../domain/repositories/ISakshamCreateInvoiceRepository';
import {InvoiceListResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceListResponse.entities';
import {StockCatListResponse} from '../../../domain/entities/SakshamCCDistributor/StockCatListResponse.entities';
import {DistributorListResponse} from '../../../domain/entities/SakshamCCDistributor/DistributorListResponse.entities';
import {StockBrandListResponse} from '../../../domain/entities/SakshamCCDistributor/StockBrandListResponse.entities';
import {StockProductListResponse} from '../../../domain/entities/SakshamCCDistributor/StockProductListResponse.entities';
import {StockShadeListResponse} from '../../../domain/entities/SakshamCCDistributor/StockShadeListResponse.entities';
import {SkuSearchResponse} from '../../../domain/entities/SakshamCCDistributor/SkuSearchResponse.entities';
import {InvoiceSearchSKUResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceSearchSKUResponse.entities';
import {InvoiceDetailsResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceDetailsResponse.entities';
import {SakshamOrderListResponse} from '../../../domain/entities/SakshamCCDistributor/SakshamOrderListResponse.entities';
import {getHeaders} from '../../services/network/network';

interface ISakshamCreateInvoiceApiResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Msg: {en: string};
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamCreateInvoiceRepository
  implements ISakshamCreateInvoiceRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async InvoiceGetList(
    params: IInvoiceGetListParams,
  ): Promise<InvoiceListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.InvoiceGetList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceListResponse([]);
    }

    return new InvoiceListResponse(res.data.Ds);
  }

  async GetDistributor(
    params: IGetDistributorParams,
  ): Promise<DistributorListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetDistributor,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DistributorListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DistributorListResponse([]);
    }

    return new DistributorListResponse(res.data.Ds);
  }

  async GetStockCatList(): Promise<StockCatListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockCatList,
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new StockCatListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new StockCatListResponse([]);
    }

    return new StockCatListResponse(res.data.Ds);
  }

  async GetStockBrandList(
    params: IGetStockBrandListParams,
  ): Promise<StockBrandListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockBrandList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new StockBrandListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new StockBrandListResponse([]);
    }

    return new StockBrandListResponse(res.data.Ds);
  }

  async GetStockProductList(
    params: IGetStockProductListParams,
  ): Promise<StockProductListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockProductList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new StockProductListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new StockProductListResponse([]);
    }

    return new StockProductListResponse(res.data.Ds);
  }

  async GetStockShdListMultipleProducts(
    params: IShadeListParams,
  ): Promise<StockShadeListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockShdListMultipleProducts,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new StockShadeListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new StockShadeListResponse([]);
    }

    return new StockShadeListResponse(res.data.Ds);
  }

  async SearchSKUMultipleParamsVr1(
    params: ISKUMultipleSearchParams,
  ): Promise<SkuSearchResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.SerchSKUMultipleParamsVr1,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new SkuSearchResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new SkuSearchResponse([]);
    }

    return new SkuSearchResponse(res.data.Ds);
  }

  async InvoiceSearchSKU(
    params: IInvoiceSearchSKUParams,
  ): Promise<InvoiceSearchSKUResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.InvoiceSearchSKU,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceSearchSKUResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceSearchSKUResponse([]);
    }

    return new InvoiceSearchSKUResponse(res.data.Ds);
  }

  async OrderConfirmationSaksham(
    params: IOrderConfirmationParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.OrderConfirmationSaksham,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async DistOrderInsert(params: IDistOrderInsertParams): Promise<any> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.DistOrderInsert,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async GetStockPrdList(params: IGetStockPrdListParams): Promise<any> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockPrdList,
      {params},
    );

    return res.data;
  }

  async GetStockShdList(params: IGetStockShdListParams): Promise<any> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetStockShdList,
      {params},
    );

    return res.data;
  }

  async RetailerInsertUpdate(
    params: IRetailerInsertUpdateParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.RetailerInsertUpdate,
      {params, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async GetInvoiceDetails(
    params: IGetInvoiceDetailsParams,
  ): Promise<InvoiceDetailsResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetInvoiceDetails,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceDetailsResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceDetailsResponse([]);
    }

    return new InvoiceDetailsResponse(res.data.Ds);
  }

  async GetSakshamOrderList(
    params: IGetSakshamOrderListParams,
  ): Promise<SakshamOrderListResponse> {
    const res = await this.privateHttp.get<ISakshamCreateInvoiceApiResponse>(
      ALL_ENDPOINTS.GetSakshamOrderList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new SakshamOrderListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new SakshamOrderListResponse([]);
    }

    return new SakshamOrderListResponse(res.data.Ds);
  }
}
