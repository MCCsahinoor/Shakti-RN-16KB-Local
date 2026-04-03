import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {CREATE_FORMDATA} from '../../services/network/network';
import {
  I_Get_Lov_Details_Request,
  I_Get_Order_Details_Request,
  I_Get_Order_List_Request,
  I_Order_Approve_Reject_Request,
  I_Order_Approve_Reject_Response,
  IOrderAcceptanceRepository,
} from '../../../domain/repositories/IOrderAcceptanceRepository';
import {GetLovDetailsData} from '../../../domain/entities/OrderAcceptence/GetLovDetailsData';
import {GetOrderListData} from '../../../domain/entities/OrderAcceptence/GetOrderListData';
import {GetOrderDetailsData} from '../../../domain/entities/OrderAcceptence/GetOrderDetailsData';
import {I_Order_Approve_Reject} from './OrderAcceptanceRepository.interface';

export class OrderAcceptanceRepository implements IOrderAcceptanceRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async GetLovDetails(credentials: I_Get_Lov_Details_Request): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetLovDetails,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    const LovDetailsDats = res.data?.Ds?.Table || [];
    return {
      lovData: LovDetailsDats.map((item: any) => new GetLovDetailsData(item)),
    };
  }

  async GetOrderList(credentials: I_Get_Order_List_Request): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetOrderListOrderAcceptance,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const orderListData = res.data?.Ds?.Table || [];
    return {
      lovData: orderListData.map((item: any) => new GetOrderListData(item)),
    };
  }

  async GetOrderDetails(
    credentials: I_Get_Order_Details_Request,
  ): Promise<any> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.GetWholesalerOrderDetails,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const approveRejectFlag = res.data?.Ds?.Table || [];
    console.log('approveRejectFlag', approveRejectFlag);

    const orderDetailsData = res.data?.Ds?.Table1 || [];
    return {
      lovData: orderDetailsData.map(
        (item: any) => new GetOrderDetailsData(item),
      ),
      ApproveRejectFlag: approveRejectFlag.map(
        (item: any) => new GetOrderListData(item),
      ),
    };
  }

  async OrderApproveReject(
    credentials: I_Order_Approve_Reject_Request,
  ): Promise<I_Order_Approve_Reject_Response> {
    const formData = credentials ? CREATE_FORMDATA(credentials) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.OrderApproveReject,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );
    const mainData = res.data;
    return {
      NoOfRecord: mainData?.NoOfRecord ?? 0,
      Msg: mainData?.Msg?.en ?? '',
      ValidUserYN: mainData?.UserValid?.ValidUserYN ?? '',
      data: mainData?.Ds ?? null,
    };
  }
}
