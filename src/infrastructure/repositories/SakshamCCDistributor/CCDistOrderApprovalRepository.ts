import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  IOrderEntryGetListParams,
  IInvoiceInsertUpdateParams,
} from '../../../domain/repositories/ICCDistOrderEntryRepository';
import {OrderStatusResponse} from '../../../domain/entities/SakshamCCDistributor/OrderStatusResponse.entities';
import {OrderEntryGetListResponse} from '../../../domain/entities/SakshamCCDistributor/OrderEntryGetListResponse.entities';
import {
  ICCDistOrderApprovalRepository,
  OrderApprovalGetPendingListParams,
  OrderApprovalGetPendingRetailerParams,
  OrderApprovalUpdateParams,
} from '../../../domain/repositories/ICCDistOrderApprovalRepository';
import {OrderApprovalPendingRetailerResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistOrderApprovalPendingRetailerResponse.entities';
import {OrderApprovalPendingListResponse} from '../../../domain/entities/SakshamCCDistributor/OrderApprovalPendingListResponse.entities';

interface ICCDistOrderApprovalResponse {
  Msg?: {en: string};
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

export class CCDistOrderApprovalRepository
  implements ICCDistOrderApprovalRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async OrderApprovalGetPendingRetailer(
    params: OrderApprovalGetPendingRetailerParams,
  ): Promise<OrderApprovalPendingRetailerResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderApprovalResponse>(
      ALL_ENDPOINTS.OrderApprovalGetPendingRetailer,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderApprovalPendingRetailerResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderApprovalPendingRetailerResponse([]);
    }

    return new OrderApprovalPendingRetailerResponse(res.data.Ds);
  }

  async OrderApprovalGetPendingList(
    params: OrderApprovalGetPendingListParams,
  ): Promise<OrderApprovalPendingListResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistOrderApprovalResponse>(
      ALL_ENDPOINTS.OrderApprovalGetPendingList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new OrderApprovalPendingListResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new OrderApprovalPendingListResponse([]);
    }

    return new OrderApprovalPendingListResponse(res.data.Ds);
  }

  async OrderApprovalUpdate(params: OrderApprovalUpdateParams): Promise<any> { 
    const res = await this.privateHttp.post<ICCDistOrderApprovalResponse>(
      ALL_ENDPOINTS.OrderApprovalUpdate,
      null,
      { params },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
