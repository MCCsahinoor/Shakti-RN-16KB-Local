import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  IDistApproval_Vr1Params,
  IDistPendingRtlrOrderParams,
  IDistPendingRtlrParams,
  IGetBilltoParams,
  IGetChqParams,
  IGetLovPaymentMethodParams,
  IGetSubDParams,
  IGetTPParams,
  IOrderEntryValidateParams,
  ISakshamOrderApprovalRepository,
  IValidateAndInsertOrderParams,
} from '../../../domain/repositories/ISakshamOrderApprovalRepository';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {DistPendingRtlrResponse} from '../../../domain/entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import {DistPendingRtlrOrderResponse} from '../../../domain/entities/SakshamCCDistributor/DistPendingRtlrOrderResponse.entities';
import {GetBilltoResponse} from '../../../domain/entities/SakshamCCDistributor/GetBilltoResponse.entities';
import {LovOrderTypeResponse} from '../../../domain/entities/SakshamCCDistributor/LovOrderTypeResponse.entities';
import {LovPaymentMethodResponse} from '../../../domain/entities/SakshamCCDistributor/LovPaymentMethodResponse.entities';
import {GetChqResponse} from '../../../domain/entities/SakshamCCDistributor/GetChqResponse.entities';
import {OrderEntryValidateResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryValidateResponse.entities';
import {GetSubDResponse} from '../../../domain/entities/SakshamCCDistributor/GetSubDResponse.entities';
import {GetTPResponse} from '../../../domain/entities/SakshamCCDistributor/GetTPResponse.entities';

interface ISakshamOrderApprovalResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Msg: {en: string};
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamOrderApprovalRepository
  implements ISakshamOrderApprovalRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async DistPendingRtlr(
    params: IDistPendingRtlrParams,
  ): Promise<DistPendingRtlrResponse> {
    const res = await this.privateHttp.get<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.DistPendingRtlr,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DistPendingRtlrResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DistPendingRtlrResponse([]);
    }

    return new DistPendingRtlrResponse(res.data.Ds);
  }

  async OrderEntryValidate(
    params: IOrderEntryValidateParams,
  ): Promise<OrderEntryValidateResponse> {
    const res = await this.privateHttp.get<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.OrderEntryValidate,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderEntryValidateResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderEntryValidateResponse([]);
    }

    return new OrderEntryValidateResponse(res.data.Ds);
  }

  async DistPendingRtlrOrder(
    params: IDistPendingRtlrOrderParams,
  ): Promise<DistPendingRtlrOrderResponse> {
    const res = await this.privateHttp.get<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.DistPendingRtlrOrder,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DistPendingRtlrOrderResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DistPendingRtlrOrderResponse([]);
    }

    return new DistPendingRtlrOrderResponse(res.data.Ds);
  }

  async DistApproval_Vr1(params: IDistApproval_Vr1Params): Promise<any> {
    const res = await this.privateHttp.get<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.DistApproval_Vr1,
      {params, ...getHeaders()},
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async GetLovOrderType(): Promise<LovOrderTypeResponse> {
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetLovOrderType,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new LovOrderTypeResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new LovOrderTypeResponse([]);
    }

    return new LovOrderTypeResponse(res.data.Ds);
  }

  async GetTP(params: IGetTPParams): Promise<GetTPResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetTP,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new GetTPResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new GetTPResponse([]);
    }

    return new GetTPResponse(res.data.Ds);
  }

  async GetSubD(params: IGetSubDParams): Promise<GetSubDResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetSubD,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new GetSubDResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new GetSubDResponse([]);
    }

    return new GetSubDResponse(res.data.Ds);
  }

  async GetChq(params: IGetChqParams): Promise<GetChqResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetChq,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new GetChqResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new GetChqResponse([]);
    }

    return new GetChqResponse(res.data.Ds);
  }

  async GetBillto(params: IGetBilltoParams): Promise<GetBilltoResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetBillto,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new GetBilltoResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new GetBilltoResponse([]);
    }

    return new GetBilltoResponse(res.data.Ds);
  }

  async ValidateAndInsertOrder(
    params: IValidateAndInsertOrderParams,
  ): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.ValidateAndInsertOrder,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}, ...getHeaders()},
    );
    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }

  async GetLovPaymentMethod(
    params: IGetLovPaymentMethodParams,
  ): Promise<LovPaymentMethodResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ISakshamOrderApprovalResponse>(
      ALL_ENDPOINTS.GetLovPaymentMethod,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new LovPaymentMethodResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new LovPaymentMethodResponse([]);
    }

    return new LovPaymentMethodResponse(res.data.Ds);
  }
}
