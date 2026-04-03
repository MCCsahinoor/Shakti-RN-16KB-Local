import {
  IClosingConfirmationRepository,
  IGetBalListBillToLvlParams,
  IGetBalVr1Params,
  IGetHistoryParams,
  IInsertClosingConfirmationParams,
} from '../../../domain/repositories/IClosingConfirmationRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {YearMonthResponse} from '../../../domain/entities/AccountsWithBerger/YearMonthResponse.entities';
import {BalVr1Response} from '../../../domain/entities/AccountsWithBerger/BalVr1Response.entities';
import {CREATE_FORMDATA} from '../../services/network/network';
import {BalListBillToLvlResponse} from '../../../domain/entities/AccountsWithBerger/BalListBillToLvlResponse.entities';
import {ClosingHistoryResponse} from '../../../domain/entities/AccountsWithBerger/ClosingHistoryResponse.entities';

interface IClosingConfirmationResponse {
  Msg: {
    en: string;
  };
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

export class ClosingConfirmationRepository
  implements IClosingConfirmationRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async getYearMonth(): Promise<YearMonthResponse> {
    const formData = null;
    const response = await this.privateHttp.post<IClosingConfirmationResponse>(
      ALL_ENDPOINTS.GetYearMonth,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    if (
      !response?.data ||
      !response.data.UserValid ||
      response.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new YearMonthResponse([]);
    }

    if (!Array.isArray(response.data.Ds) || response.data.Ds.length === 0) {
      return new YearMonthResponse([]);
    }

    return new YearMonthResponse(response.data.Ds);
  }

  async getBalVr1(credentials: IGetBalVr1Params): Promise<BalVr1Response> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<IClosingConfirmationResponse>(
      ALL_ENDPOINTS.GetBalVr1,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BalVr1Response([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BalVr1Response([]);
    }

    return new BalVr1Response(res.data.Ds);
  }

  async insertClosingConfirmation(
    params: IInsertClosingConfirmationParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<IClosingConfirmationResponse>(
      ALL_ENDPOINTS.InsertClosingConfirmation,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    return {
      Msg: res?.data?.Msg?.en,
      ValidUserYN: res?.data?.UserValid?.ValidUserYN,
      NoOfRecord: res?.data?.NoOfRecord,
    };
  }

  async getHistory(params: IGetHistoryParams): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<IClosingConfirmationResponse>(
      ALL_ENDPOINTS.GetHistory,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new ClosingHistoryResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new ClosingHistoryResponse([]);
    }

    return new ClosingHistoryResponse(res.data.Ds);
  }

  async getBalListBillToLvl(
    params: IGetBalListBillToLvlParams,
  ): Promise<BalListBillToLvlResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<IClosingConfirmationResponse>(
      ALL_ENDPOINTS.GetBalListBillToLvl,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new BalListBillToLvlResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new BalListBillToLvlResponse([]);
    }

    return new BalListBillToLvlResponse(res.data.Ds);
  }
}
