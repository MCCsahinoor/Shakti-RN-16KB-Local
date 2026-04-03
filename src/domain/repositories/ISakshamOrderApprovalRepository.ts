import {DistPendingRtlrResponse} from '../entities/SakshamCCDistributor/DistPendingRtlrResponse.entities';
import {DistPendingRtlrOrderResponse} from '../entities/SakshamCCDistributor/DistPendingRtlrOrderResponse.entities';
import {GetBilltoResponse} from '../entities/SakshamCCDistributor/GetBilltoResponse.entities';
import {LovOrderTypeResponse} from '../entities/SakshamCCDistributor/LovOrderTypeResponse.entities';
import {LovPaymentMethodResponse} from '../entities/SakshamCCDistributor/LovPaymentMethodResponse.entities';
import {GetChqResponse} from '../entities/SakshamCCDistributor/GetChqResponse.entities';
import {OrderEntryValidateResponse} from '../entities/SakshamCCDistributor/OrderEntryValidateResponse.entities';
import {GetSubDResponse} from '../entities/SakshamCCDistributor/GetSubDResponse.entities';
import {GetTPResponse} from '../entities/SakshamCCDistributor/GetTPResponse.entities';

export interface ISakshamOrderApprovalRepository {
  DistPendingRtlr(
    params: IDistPendingRtlrParams,
  ): Promise<DistPendingRtlrResponse>;
  DistPendingRtlrOrder(
    params: IDistPendingRtlrOrderParams,
  ): Promise<DistPendingRtlrOrderResponse>;
  DistApproval_Vr1(params: IDistApproval_Vr1Params): Promise<any>;
  ValidateAndInsertOrder(params: IValidateAndInsertOrderParams): Promise<any>;
  GetBillto(params: IGetBilltoParams): Promise<GetBilltoResponse>;
  GetLovOrderType(): Promise<LovOrderTypeResponse>;
  GetTP(params: IGetTPParams): Promise<GetTPResponse>;
  GetSubD(params: IGetSubDParams): Promise<GetSubDResponse>;
  GetLovPaymentMethod(
    params: IGetLovPaymentMethodParams,
  ): Promise<LovPaymentMethodResponse>;
  GetChq(params: IGetChqParams): Promise<GetChqResponse>;
  OrderEntryValidate(
    params: IOrderEntryValidateParams,
  ): Promise<OrderEntryValidateResponse>;
}

export interface IDistPendingRtlrParams {
  dist_code: string;
}

export interface IDistPendingRtlrOrderParams {
  dist_code: string;
  rtlr_code: string;
}

export interface IDistApproval_Vr1Params {
  dist_code: string;
  jsonstr: string;
}

export interface IValidateAndInsertOrderParams {
  OrderJson: any;
}

export interface IGetBilltoParams {
  DealerCode: string;
}

export interface IGetTPParams {
  Billto: string;
  keyword: string;
}

export interface IGetSubDParams {
  DealerCode: string;
  keyword: string;
}

export interface IGetLovPaymentMethodParams {
  DealerCode: string;
  BillTo: string;
}

export interface IGetChqParams {
  Billto: string;
  keyword: string;
}

export interface IOrderEntryValidateParams {
  dist_code: string;
  rtlr_code: string;
}
