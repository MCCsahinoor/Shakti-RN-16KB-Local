import {DistributorListResponse} from '../entities/SakshamCCDistributor/DistributorListResponse.entities';
import {InvoiceListResponse} from '../entities/SakshamCCDistributor/InvoiceListResponse.entities';
import {StockCatListResponse} from '../entities/SakshamCCDistributor/StockCatListResponse.entities';
import {StockBrandListResponse} from '../entities/SakshamCCDistributor/StockBrandListResponse.entities';
import {StockProductListResponse} from '../entities/SakshamCCDistributor/StockProductListResponse.entities';
import {StockShadeListResponse} from '../entities/SakshamCCDistributor/StockShadeListResponse.entities';
import {SkuSearchResponse} from '../entities/SakshamCCDistributor/SkuSearchResponse.entities';
import {InvoiceSearchSKUResponse} from '../entities/SakshamCCDistributor/InvoiceSearchSKUResponse.entities';
import {InvoiceDetailsResponse} from '../entities/SakshamCCDistributor/InvoiceDetailsResponse.entities';
import {SakshamOrderListResponse} from '../entities/SakshamCCDistributor/SakshamOrderListResponse.entities';

export interface ISakshamCreateInvoiceRepository {
  InvoiceGetList(
    credentials: IInvoiceGetListParams,
  ): Promise<InvoiceListResponse>;
  GetStockCatList(): Promise<StockCatListResponse>;
  GetDistributor(
    params: IGetDistributorParams,
  ): Promise<DistributorListResponse>;
  GetStockBrandList(
    params: IGetStockBrandListParams,
  ): Promise<StockBrandListResponse>;
  GetStockProductList(
    params: IGetStockProductListParams,
  ): Promise<StockProductListResponse>;
  GetStockShdListMultipleProducts(
    params: IShadeListParams,
  ): Promise<StockShadeListResponse>;
  SearchSKUMultipleParamsVr1(
    params: ISKUMultipleSearchParams,
  ): Promise<SkuSearchResponse>;
  InvoiceSearchSKU(
    params: IInvoiceSearchSKUParams,
  ): Promise<InvoiceSearchSKUResponse>;
  OrderConfirmationSaksham(params: IOrderConfirmationParams): Promise<any>;
  DistOrderInsert(params: IDistOrderInsertParams): Promise<any>;
  GetStockPrdList(params: IGetStockPrdListParams): Promise<any>;
  GetStockShdList(params: IGetStockShdListParams): Promise<any>;
  RetailerInsertUpdate(params: IRetailerInsertUpdateParams): Promise<any>;
  GetInvoiceDetails(
    params: IGetInvoiceDetailsParams,
  ): Promise<InvoiceDetailsResponse>;
  GetSakshamOrderList(
    params: IGetSakshamOrderListParams,
  ): Promise<SakshamOrderListResponse>;
}

export interface IInvoiceGetListParams {
  dist_code: string;
  fdate: string;
  tdate: string;
}

export interface IGetDistributorParams {
  rtlr_code: string;
}

export interface IGetStockBrandListParams {
  cat_id: string;
}

export interface IGetStockProductListParams {
  jsonstr: string;
}

export interface IShadeListParams {
  keyword: string;
  jsonstr: string;
}

export interface ISKUMultipleSearchParams {
  dist_code: string;
  rtlr_code: string;
  jsonstr: string;
}

export interface IInvoiceSearchSKUParams {
  dist_code: string;
  rtlr_code: string;
  jsonstr: string;
}

export interface IOrderConfirmationParams {
  oh_id: string;
}

export interface IDistOrderInsertParams {
  jsonstr: string;
}

export interface IGetStockPrdListParams {
  keyword: string;
}

export interface IGetStockShdListParams {
  keyword: string;
  prd_code: string;
}

export interface IRetailerInsertUpdateParams {
  jsonstr: string;
}

export interface IGetInvoiceDetailsParams {
  oh_id: string;
}

export interface IGetSakshamOrderListParams {
  rtlr_code: string;
  status_code: string;
  frm_dt: string;
  to_dt: string;
}
