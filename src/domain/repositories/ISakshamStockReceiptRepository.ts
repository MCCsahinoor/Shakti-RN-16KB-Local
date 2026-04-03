import {RetailerInvoiceListResponse} from '../entities/SakshamCCDistributor/RetailerInvoiceListResponse.entities';
import {RetailerInvoiceGetDetailResponse} from '../entities/SakshamCCDistributor/RetailerInvoiceGetDetailResponse.entities';

export interface ISakshamStockReceiptRepository {
  RetailerInvoiceList(
    params: IGetStockReceiptListParams,
  ): Promise<RetailerInvoiceListResponse>;
  RetailerInvoiceGetDetail(
    params: IGetStockReceiptDetailParams,
  ): Promise<RetailerInvoiceGetDetailResponse>;
  RetailerInvoiceMRUpdate(params: IGetStockReceiptMRUpdateParams): Promise<any>;
}

export interface IGetStockReceiptListParams {
  rtlr_code: string;
  fdate: string;
  tdate: string;
}

export interface IGetStockReceiptDetailParams {
  invoice_id: string;
}

export interface IGetStockReceiptMRUpdateParams {
  jsonstr: any;
}
