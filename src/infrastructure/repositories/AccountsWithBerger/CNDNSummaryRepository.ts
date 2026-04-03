import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  ICNDNSummaryRepository,
  IGetDashboardCNDNReportParams,
} from '../../../domain/repositories/ICNDNSummaryRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {CREATE_FORMDATA} from '../../services/network/network';
import {CNDNResponse} from '../../../domain/entities/AccountsWithBerger/CNDNResponse.entities';

interface ICNDNResponse {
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

export class CNDNSummaryRepository implements ICNDNSummaryRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetDashboardCNDNReport(
    credentials: IGetDashboardCNDNReportParams,
  ): Promise<CNDNResponse> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<ICNDNResponse>(
      ALL_ENDPOINTS.GetDashboardCNDNReport,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    // If no response or invalid user, return empty response
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CNDNResponse([]);
    }

    // If no Ds array or empty, return empty response
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CNDNResponse([]);
    }

    return new CNDNResponse(res.data.Ds);
  }
}
