import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  ICCDistOrderEntryRepository,
  IOrderConfirmationParams,
  IOrderEntryGetDetailParams,
  IOrderInsertByDistributorParams,
  IOrderEntryGetListParams,
  IOrderInsertUpdateByRetailerParams,
  IProductBrandGetParams,
  IProductCatgGetParams,
  IProductGetParams,
  IProductSkuGetParams,
  IInvoiceInsertUpdateParams,
} from '../../../domain/repositories/ICCDistOrderEntryRepository';
import {OrderStatusResponse} from '../../../domain/entities/SakshamCCDistributor/OrderStatusResponse.entities';
import {OrderEntryGetListResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryGetListResponse.entities';
import {CCDistProductCatgResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import {CCDistOrderEntryDetailResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistOrderEntryDetailResponse.entities';
import {CCDistProductBrandResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistProductBrandResponse.entities';
import {CCDistProductResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistProductResponse.entities';
import {CCDistProductSkuResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';

interface ICCDistOrderEntryResponse {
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

export class CCDistOrderEntryRepository implements ICCDistOrderEntryRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetOrderStatusLOV(): Promise<OrderStatusResponse> {
    const res = await this.privateHttp.get<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.GetOrderStatusLOV,
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderStatusResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderStatusResponse([]);
    }

    return new OrderStatusResponse(res.data.Ds);
  }

  async OrderEntryGetList(
    params: IOrderEntryGetListParams,
  ): Promise<OrderEntryGetListResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.OrderEntryGetList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderEntryGetListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderEntryGetListResponse([]);
    }

    return new OrderEntryGetListResponse(res.data.Ds);
  }

  async ProductCatgGet(
    params: IProductCatgGetParams,
  ): Promise<CCDistProductCatgResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.ProductCatgGet,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistProductCatgResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistProductCatgResponse([]);
    }
    return new CCDistProductCatgResponse(res.data.Ds);
  }

  async ProductBrandGet(
    params: IProductBrandGetParams,
  ): Promise<CCDistProductBrandResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.ProductBrandGet,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistProductBrandResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistProductBrandResponse([]);
    }
    return new CCDistProductBrandResponse(res.data.Ds);
  }

  async ProductGet(params: IProductGetParams): Promise<CCDistProductResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.ProductGet,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistProductResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistProductResponse([]);
    }
    return new CCDistProductResponse(res.data.Ds);
  }

  async ProductSkuGet(
    params: IProductSkuGetParams,
  ): Promise<CCDistProductSkuResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.ProductSkuGet,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistProductSkuResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistProductSkuResponse([]);
    }
    return new CCDistProductSkuResponse(res.data.Ds);
  }

  async OrderEntryGetDetail(
    params: IOrderEntryGetDetailParams,
  ): Promise<CCDistOrderEntryDetailResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.OrderEntryGetDetail,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistOrderEntryDetailResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistOrderEntryDetailResponse([]);
    }
    return new CCDistOrderEntryDetailResponse(res.data.Ds);
  }

  async OrderInsertUpdateByRetailer(
    params: IOrderInsertUpdateByRetailerParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.OrderInsertUpdateByRetailer,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async OrderInsertByDistributor(
    params: IOrderInsertByDistributorParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.OrderInsertByDistributor,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async OrderConfirmation(params: IOrderConfirmationParams): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.OrderConfirmation,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async InvoiceInsertUpdate(params: IInvoiceInsertUpdateParams): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderEntryResponse>(
      ALL_ENDPOINTS.InvoiceInsertUpdate,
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
