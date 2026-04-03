import {InvoiceHistoryResponse} from '../entities/SakshamCCDistributor/InvoiceHistory.entities';
import {InvoiceGetDetailResponse} from '../entities/SakshamCCDistributor/InvoiceGetDetailResponse.entities';

export interface ISakshamInvoiceHistoryRepository {
  GetInvoiceHistory(
    params: IGetInvoiceHistoryParams,
  ): Promise<InvoiceHistoryResponse>;
  InvoiceGetDetail(
    params: IInvoiceGetDetailParams,
  ): Promise<InvoiceGetDetailResponse>;
  GenerateInvoiceReportVr1(
    params: IGenerateInvoiceReportVr1Params,
  ): Promise<any>;
}

export interface IGetInvoiceHistoryParams {
  dist_code: string;
  fdate: string;
  tdate: string;
  rtlr_code: string;
  inv_type: string;
}

export interface IInvoiceGetDetailParams {
  hdr_id: string;
}

export interface IGenerateInvoiceReportVr1Params {
  invoiceId: string;
}
