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

interface IInvoiceHistoryApiResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamInvoiceHistoryRepository
  implements ISakshamInvoiceHistoryRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async GetInvoiceHistory(
    params: IGetInvoiceHistoryParams,
  ): Promise<InvoiceHistoryResponse> {
    const res = await this.privateHttp.get<IInvoiceHistoryApiResponse>(
      ALL_ENDPOINTS.GetInvoiceHistory,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceHistoryResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceHistoryResponse([]);
    }

    return new InvoiceHistoryResponse(res.data.Ds);
  }

  async InvoiceGetDetail(
    params: IInvoiceGetDetailParams,
  ): Promise<InvoiceGetDetailResponse> {
    const res = await this.privateHttp.get<IInvoiceHistoryApiResponse>(
      ALL_ENDPOINTS.InvoiceGetDetail,
      {params},
    );

    console.log('InvoiceGetDetail ===> ', res.data);

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceGetDetailResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceGetDetailResponse([]);
    }

    return new InvoiceGetDetailResponse(res.data.Ds);
  }

  async GenerateInvoiceReportVr1(
    params: IGenerateInvoiceReportVr1Params,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GenerateInvoiceReportVr1,
      {params},
    );
    if (
      !res?.data?.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y' ||
      !res?.data?.Ds
    ) {
      return {
        isValid: false,
        downloadLink: null,
      };
    }

    return {
      isValid: true,
      downloadLink: res.data.Ds,
    };
  }
}
