import {OrderStatusResponse} from '../entities/SakshamCCDistributor/OrderStatusResponse.entities';
import {OrderEntryGetListResponse} from '../entities/SakshamCCDistributor/OrderEntryGetListResponse.entities';
import {CCDistProductCatgResponse} from '../entities/SakshamCCDistributor/CCDistProductCatgResponse.entities';
import {CCDistOrderEntryDetailResponse} from '../entities/SakshamCCDistributor/CCDistOrderEntryDetailResponse.entities';
import {CCDistProductResponse} from '../entities/SakshamCCDistributor/CCDistProductResponse.entities';
import {CCDistProductBrandResponse} from '../entities/SakshamCCDistributor/CCDistProductBrandResponse.entities';
import {CCDistProductSkuResponse} from '../entities/SakshamCCDistributor/CCDistProductSkuResponse.entities';

export interface ICCDistOrderEntryRepository {
  GetOrderStatusLOV(): Promise<OrderStatusResponse>;
  OrderEntryGetList(
    params: IOrderEntryGetListParams,
  ): Promise<OrderEntryGetListResponse>;
  ProductCatgGet(
    params: IProductCatgGetParams,
  ): Promise<CCDistProductCatgResponse>;
  ProductBrandGet(
    params: IProductBrandGetParams,
  ): Promise<CCDistProductBrandResponse>;
  ProductGet(params: IProductGetParams): Promise<CCDistProductResponse>;
  ProductSkuGet(
    params: IProductSkuGetParams,
  ): Promise<CCDistProductSkuResponse>;
  OrderEntryGetDetail(
    params: IOrderEntryGetDetailParams,
  ): Promise<CCDistOrderEntryDetailResponse>;
  OrderInsertUpdateByRetailer(
    params: IOrderInsertUpdateByRetailerParams,
  ): Promise<any>;
  OrderInsertByDistributor(
    params: IOrderInsertByDistributorParams,
  ): Promise<any>;
  OrderConfirmation(params: IOrderConfirmationParams): Promise<any>;
  InvoiceInsertUpdate(params: IInvoiceInsertUpdateParams): Promise<any>;
}

export interface IOrderEntryGetListParams {
  sd_id: string;
  status_code: string;
  frm_dt: string;
  to_dt: string;
}

export interface IProductCatgGetParams {
  url: string;
}

export interface IProductBrandGetParams {
  url: string;
  cat_id: string;
}

export interface IProductGetParams {
  jsonstr: string;
}

export interface IProductSkuGetParams {
  sd_id: string;
  dist_code: string;
  jsonstr: string;
}

export interface IOrderEntryGetDetailParams {
  oh_id: string;
}

export interface IOrderInsertUpdateByRetailerParams {
  jsonstr: string;
}

export interface IOrderInsertByDistributorParams {
  jsonstr: string;
}

export interface IOrderConfirmationParams {
  oh_id: string;
}

export interface IInvoiceInsertUpdateParams {
  jsonstr: string;
}
