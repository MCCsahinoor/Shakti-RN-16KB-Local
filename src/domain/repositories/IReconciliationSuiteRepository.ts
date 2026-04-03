import {DealerReconRetailerListResponse} from '../entities/ReconciliationSuite/DealerReconRetailerListResponse.entities';
import {BillToAgainstResponse} from '../entities/ReconciliationSuite/BillToAgainstResponse.entities';
import {DealerGrossReconStatementDataResponse} from '../entities/ReconciliationSuite/DealerGrossReconStatementDataResponse.entities';

export interface IReconciliationSuiteRepository {
  getDealerReconRetailerList(): Promise<DealerReconRetailerListResponse>;
  getBillToAgainst(
    params: IGetBillToAgainstParams,
  ): Promise<BillToAgainstResponse>;
  getDealerStatement(params: IGetDealerStatementParams): Promise<any>;
  getDealerGrossReconStatementdata(
    params: IGetDealerGrossReconStatementdataParams,
  ): Promise<DealerGrossReconStatementDataResponse>;
  getDealerGrossReconStatementPDF(
    params: IGetDealerGrossReconStatementPDFParams,
  ): Promise<any>;
  GetDealerSchemeReconStatementPDF(
    params: IGetDealerSchemeReconStatementPDFParams,
  ): Promise<any>;
}

export interface IGetBillToAgainstParams {
  dealer_code: string;
}

export interface IGetDealerStatementParams {
  dealer_code: string;
  bill_to: string;
  from_date: string;
  to_date: string;
}

export interface IGetDealerGrossReconStatementdataParams {
  dealer_code: string;
  bill_to: string;
  month: string;
  year: string;
}

export interface IGetDealerGrossReconStatementPDFParams {
  dealer_code: string;
  bill_to: string;
  month: string;
  year: string;
}

export interface IGetDealerSchemeReconStatementPDFParams {
  dealer_code: string;
  bill_to: string;
  retailer_code: string;
  month: string;
  year: string;
  type: string;
}
