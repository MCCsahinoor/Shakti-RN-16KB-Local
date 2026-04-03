import { I_getAccessoriesReqList_Response, I_getAccessoriesReqList_ValueResponse } from "../../infrastructure/repositories/PainterliftingActivation/PainterliftingActivation.interface";
import { AccessoriesReqListEntity } from "../entities/PainterliftingActivation/PainterliftingActivation.entities";
import { sclProductListEntity } from "../entities/PainterliftingActivation/slcProductList.entities";

export interface I_getAccessoriesReqList_Request {
  dlr_code: string;
  status: string;
}

export interface I_getAccessoriesReqList {
  data: AccessoriesReqListEntity[];
}

export interface I_slcProductList_Request {
  dlr_code: string;
  painter_code: string;
  status: string;
}

export interface I_slcProductList {
  data: sclProductListEntity[];
}

export interface I_SubmitSlcApprovalData_Request {
  dlr_code: string;
  painter_code: string;
  approval_data: I_SubmitSlcApprovalData_ApprovalDatum[];
}

export interface I_SubmitSlcApprovalData_ApprovalDatum {
  trx_id: string;
  approval_status: string;
}

export interface I_SubmitSlcApprovalData_Res {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
}

export interface IPainterliftingActivationRepository {
  getAccessoriesReqList(data: I_getAccessoriesReqList_Request): Promise<I_getAccessoriesReqList>;
  slcProductList(data: I_slcProductList_Request): Promise<I_slcProductList>;
  SubmitSlcApprovalData(data: I_SubmitSlcApprovalData_Request): Promise<I_SubmitSlcApprovalData_Res>;
}