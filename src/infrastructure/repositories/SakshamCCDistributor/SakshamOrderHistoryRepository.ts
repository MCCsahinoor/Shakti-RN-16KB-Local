import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';

import {
  IGenerateInvoiceReportVr1Params,
  IGetInvoiceHistoryParams,
  IInvoiceGetDetailParams,
  ISakshamInvoiceHistoryRepository,
} from '../../../domain/repositories/ISakshamInvoiceHistoryRepository';
import {InvoiceHistoryResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceHistory.entities';
import {InvoiceGetDetailResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceGetDetailResponse.entities';
import {RetailerStockListResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerStockListResponse.entities';
import {RetailerStockDetailsResponse} from '../../../domain/entities/SakshamCCDistributor/RetailerStockDetailsResponse.entities';
import {
  IGetDetailParams,
  IGetRetailerListVr1Params,
  ISakshamRetailerStockRepository,
} from '../../../domain/repositories/ISakshamRetailerStockRepository';
import {
  DistGetListParams,
  GetDistributorApplicableDealerListParams,
  ISakshamOrderHistoryRepository,
} from '../../../domain/repositories/ISakshamOrderHistoryRepository';
import {
  DistributorApplicableDealerListResponse,
  IDistributorApplicableDealerListResponse,
} from '../../../domain/entities/SakshamCCDistributor/DistributorApplicableDealerListResponse.entities';
import {DistGetListResponse} from '../../../domain/entities/SakshamCCDistributor/DistGetListResponse.entities';

interface ISakshamOrderHistoryResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamOrderHistoryRepository
  implements ISakshamOrderHistoryRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async GetDistributorApplicableDealerList(
    params: GetDistributorApplicableDealerListParams,
  ): Promise<DistributorApplicableDealerListResponse> {
    const res = await this.privateHttp.get<ISakshamOrderHistoryResponse>(
      ALL_ENDPOINTS.GetDistributorApplicableDealerList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DistributorApplicableDealerListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DistributorApplicableDealerListResponse([]);
    }

    return new DistributorApplicableDealerListResponse(res.data.Ds);
  }

  async DistGetList(params: DistGetListParams): Promise<DistGetListResponse> {
    const res = await this.privateHttp.get<ISakshamOrderHistoryResponse>(
      ALL_ENDPOINTS.DistGetList,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DistGetListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DistGetListResponse([]);
    }

    return new DistGetListResponse(res.data.Ds);
  }
}
