import { IPainterDetailsReq } from '../../infrastructure/repositories/Painters/Painter.interface';
import { AccessoriesReqListEntity, BankDetailsEntity, PainterColorAppDetailsEntity, PainterDetailsEntity, PainterIdeaLinkListEntity, PainterSelloutGiftEntity, PainterSelloutPaymentEntity } from '../entities/Painter/PainterDetails.entities';

export interface IPainterDetailsResponse {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: PainterDetailsEntity;
}

export interface I_MasterPainter_Request {
  UserId: string;
  dlrCode: string;
  finYr: string;
  skip: number;
  take: number;
  SearchKey: string;
}
export interface I_LWPoint_Request {
  UserId: string;
  PainterCode: string;
  YrType: string;
  finYr: any;
}

export interface I_ToolPurchased_Request {
  UserId: string;
  PainterCode: string;
}

export interface I_AccessoriesReqList_Request {
  painterGuid: string;
}

export interface I_AccessoriesReqList_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: AccessoriesReqListEntity[];
}

export interface I_PainterIdeaLinkList_Request {
  painterCode: string;
}
export interface I_PainterSellout_Gift_Request {
  painterCode: string,
  finYear: string
}
export interface I_PainterColorAppDetails_Request {
  PainterMobile: string
}
export interface I_PainterIdeaLinkList_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: PainterIdeaLinkListEntity[];
}

export interface I_PainterSellOut_Gift_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: PainterSelloutGiftEntity[];
}

export interface I_PainterColorAppDetails_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  data: PainterColorAppDetailsEntity[];
}

export interface I_PainterSellout_Payment_Response {
  NoOfRecord: number;
  Msg: string;
  ValidUserYN: string;
  paymentList: PainterSelloutPaymentEntity[];
  bankDetails: BankDetailsEntity[];
}
export interface I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request {
  pntrGUID: string;
}

export interface IPaintersRepository {
  getPainterDetails(
    credentials: IPainterDetailsReq,
  ): Promise<IPainterDetailsResponse>;
  getMasterPainterDetails(data: I_MasterPainter_Request): Promise<any>;
  getLWPoint(data: I_LWPoint_Request): Promise<any>;
  getToolPurchased(data: I_ToolPurchased_Request): Promise<any>;
  getAccessoriesReqList(data: I_AccessoriesReqList_Request): Promise<I_AccessoriesReqList_Response>;
  getPainterIdeaLinkList(data: I_PainterIdeaLinkList_Request): Promise<I_PainterIdeaLinkList_Response>;
  getPainterSelloutGiftList(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellOut_Gift_Response>;
  getPainterColorAppDetails(data: I_PainterColorAppDetails_Request): Promise<I_PainterColorAppDetails_Response>;
  getPainterSelloutPayment(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellout_Payment_Response>;
  GetDashboardPntrWiseLeadDtls(data: I_Get_Dashboard_Pntr_Wise_Lead_Dtls_Request): Promise<any>;
}
