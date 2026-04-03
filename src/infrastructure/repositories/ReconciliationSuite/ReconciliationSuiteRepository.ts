import {
  IGetBillToAgainstParams,
  IGetDealerGrossReconStatementdataParams,
  IGetDealerGrossReconStatementPDFParams,
  IGetDealerSchemeReconStatementPDFParams,
  IGetDealerStatementParams,
  IReconciliationSuiteRepository,
} from '../../../domain/repositories/IReconciliationSuiteRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {DealerReconRetailerListResponse} from '../../../domain/entities/ReconciliationSuite/DealerReconRetailerListResponse.entities';
import {BillToAgainstResponse} from '../../../domain/entities/ReconciliationSuite/BillToAgainstResponse.entities';
import {DealerGrossReconStatementDataResponse} from '../../../domain/entities/ReconciliationSuite/DealerGrossReconStatementDataResponse.entities';

export class ReconciliationSuiteRepository
  implements IReconciliationSuiteRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async getDealerReconRetailerList(): Promise<DealerReconRetailerListResponse> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDealerReconRetailerList,
      {},
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    const validUserYN = res?.data?.ValidUserYN;
    const dealerList = res?.data?.data?.Table;
    if (validUserYN !== 'Y' || !Array.isArray(dealerList)) {
      return new DealerReconRetailerListResponse([]);
    }
    return new DealerReconRetailerListResponse(dealerList);
  }

  async getBillToAgainst(
    params: IGetBillToAgainstParams,
  ): Promise<BillToAgainstResponse> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetBillToAgainst,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    const validUserYN = res?.data?.ValidUserYN;
    const billToList = res?.data?.data?.Table;
    if (validUserYN !== 'Y' || !Array.isArray(billToList)) {
      return new BillToAgainstResponse([]);
    }
    return new BillToAgainstResponse(billToList);
  }

  async getDealerStatement(params: IGetDealerStatementParams): Promise<any> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDealerStatement,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    return res.data;
  }

  async GetDealerSchemeReconStatementPDF(
    params: IGetDealerSchemeReconStatementPDFParams,
  ): Promise<any> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDealerSchemeReconStatementPDF,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    return res.data;
  }

  async getDealerGrossReconStatementdata(
    params: IGetDealerGrossReconStatementdataParams,
  ): Promise<DealerGrossReconStatementDataResponse> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDealerGrossReconStatementdata,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    const validUserYN = res?.data?.ValidUserYN;
    const statementList = res?.data?.data?.Table;
    if (validUserYN !== 'Y' || !Array.isArray(statementList)) {
      return new DealerGrossReconStatementDataResponse([]);
    }
    return new DealerGrossReconStatementDataResponse(statementList);
  }

  async getDealerGrossReconStatementPDF(
    params: IGetDealerGrossReconStatementPDFParams,
  ): Promise<any> {
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDealerGrossReconStatementPDF,
      params,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        },
      },
    );
    console.log('res===>', res);
    return res.data;
  }
}
