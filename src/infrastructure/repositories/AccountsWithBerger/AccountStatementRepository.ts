import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {
  IAccountStatementRepository,
  IGetDashboardSOAParams,
  IGetRetailerListParams,
} from '../../../domain/repositories/IAccountStatementRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  AccountTypeList,
  AccountTypeListResponse,
  AccountTypeListResult,
} from '../../../domain/entities/AccountsWithBerger/AccountTypeList';
import {
  RetailerTypeList,
  RetailerTypeListResponse,
  RetailerTypeListResult,
} from '../../../domain/entities/AccountsWithBerger/RetailerTypeList';
import {
  DashboardSOADetails,
  DashboardSOADetailsResponse,
  DashboardSOADetailsResult,
} from '../../../domain/entities/AccountsWithBerger/DashboardSOADetails';
export class AccountStatementRepository implements IAccountStatementRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async getAccountTypeList(): Promise<AccountTypeListResult> {
    const formData = null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetAccountTypeList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    return res?.data
      ? AccountTypeList.processResponse(res.data as AccountTypeListResponse)
      : {result: [], isValid: false};
  }

  async getRetailerList(
    credentials: IGetRetailerListParams,
  ): Promise<RetailerTypeListResult> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetRetailerList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    return res?.data
      ? RetailerTypeList.processResponse(res.data as RetailerTypeListResponse)
      : {result: [], isValid: false};
  }

  async getDashboardSOA(
    credentials: IGetDashboardSOAParams,
  ): Promise<DashboardSOADetailsResult> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetDashboardSOA,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    return res?.data
      ? DashboardSOADetails.processResponse(
          res.data as DashboardSOADetailsResponse,
        )
      : {
          openingBalance: [],
          transactions: [],
          closingBalance: [],
          pagination: [],
          isValid: false,
        };
  }
}
