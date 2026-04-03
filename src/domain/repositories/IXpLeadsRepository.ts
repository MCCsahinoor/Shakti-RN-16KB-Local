import {XpLeadLovResponse} from '../entities/XpLeadEntry/XpLeadLovLists.entities';

export interface IGetLeadDetailsListParams {
  DealerCode: string;
  Frmdate: string;
  Todate: string;
  SearchKey: string;
  lead_source: string;
  SearchLeadType: string;
}

export interface ICustomerPinCode_get_Vr1Params {
  pinCode: string;
}

export interface ISearchPainterListParams {
  pin_code: string;
  search_str: string;
}

export interface IGetOfferDetailsByPromoCodeParams {
  promo_code: string;
}

export interface IValidatePromoCodeParams {
  promo_code: string;
}

export interface IInsertCustomerLeadInfoParams {
  jsonstr: any;
}

export interface IGetQuotationDetailsByLeadIdParams {
  leadId: string;
}

export interface IGetOrderDetailsParams {
  order_id: string;
}

export interface IMakeCallParams {
  to_mobile: string;
  lead_id: string;
  lead_guid: string;
}

export interface IGetXCLeadDashBoardDataParams {
  fr_dt: string;
  to_dt: string;
  ld_type: string;
  period: string;
}

export interface IXpLeadsRepository {
  LeadGetList(params: IGetLeadDetailsListParams): Promise<any>;
  CustomerPinCode_get_Vr1(params: ICustomerPinCode_get_Vr1Params): Promise<any>;
  SearchPainterList(params: ISearchPainterListParams): Promise<any>;
  ValidatePromoCode(params: IValidatePromoCodeParams): Promise<any>;
  GetOfferDetailsByPromoCode(
    params: IGetOfferDetailsByPromoCodeParams,
  ): Promise<any>;
  LovDetails_get(): Promise<XpLeadLovResponse | null>;
  InsertCustomerLeadInfo(params: IInsertCustomerLeadInfoParams): Promise<any>;
  GetQuotationDetailsByLeadId(
    params: IGetQuotationDetailsByLeadIdParams,
  ): Promise<any>;
  GetEshambandhOrderDetails(params: IGetOrderDetailsParams): Promise<any>;
  MakeLeadCallToPainterAPI(params: IMakeCallParams): Promise<any>;
  GetXCLeadType(): Promise<any>;
  GetXCLeadDashBoard(params: IGetXCLeadDashBoardDataParams): Promise<any>;
}
