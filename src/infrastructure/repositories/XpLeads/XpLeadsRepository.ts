import { validatePincodeData, validatePincodeDataResponse } from "../../../domain/entities/XpLeadEntry/XpLeadEntry.entities";
import { ISearchPainterListParams, IGetLeadDetailsListParams, IValidatePromoCodeParams, IXpLeadsRepository, ICustomerPinCode_get_Vr1Params, IGetOfferDetailsByPromoCodeParams, IInsertCustomerLeadInfoParams, IGetQuotationDetailsByLeadIdParams, IGetOrderDetailsParams, IMakeCallParams, IGetXCLeadDashBoardDataParams } from "../../../domain/repositories/IXpLeadsRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { XpLeadLovResponse } from "../../../domain/entities/XpLeadEntry/XpLeadLovLists.entities";
import { getHeaders } from "../../services/network/network";
import { ValidatePromocodeResponse } from "../../../domain/entities/XpLeadEntry/XpLeadValidatePromocode.entities";
import { ViewPromocodeOfferResponse } from "../../../domain/entities/XpLeadEntry/XpLeadViewPromocodeOffer.entities";
import { PainterListResponse } from "../../../domain/entities/XpLeadEntry/XpLeadEntryPainterList.entities";
import { XpLeadListResponse } from "../../../domain/entities/XpLeadEntry/XpLeadList.entities";
import { XpLeadQuotationDetailResponse } from "../../../domain/entities/XpLeadEntry/XpLeadQuotationdtl.entities";
import { XpOrderDetailsResponse, XpOrderListResponse } from "../../../domain/entities/XpLeadEntry/XpOrderList.entities";
import { XpLeadTypeListResponse } from "../../../domain/entities/XpLeadEntry/XpLeadType";
import { XpLeadDashboardListResponse } from "../../../domain/entities/XpLeadEntry/XpLeadDashboard.entities";

export class XpLeadsRepository implements IXpLeadsRepository {
    private readonly privateHttp: PrivateHTTP;
    constructor() {
        this.privateHttp = new PrivateHTTP();
    }
    async LeadGetList(params: IGetLeadDetailsListParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.LeadGetList,null,
        {params, headers: { ...getHeaders() } });
            if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new XpLeadListResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new XpLeadListResponse([]);
            }
            return new XpLeadListResponse(res.data);
    }
    async CustomerPinCode_get_Vr1(params: ICustomerPinCode_get_Vr1Params): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.CustomerPinCode_get_Vr1, null,
            { params, headers: { ...getHeaders() } });
        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new validatePincodeDataResponse([]);
        }
        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new validatePincodeDataResponse([]);
        }
        return new validatePincodeDataResponse(res.data);
    }
    async SearchPainterList(params: ISearchPainterListParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.SearchPainterList,
             null,
             {params, headers: { ...getHeaders() } });
             if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new PainterListResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new PainterListResponse([]);
            }
            return new PainterListResponse(res.data);
    }

    async ValidatePromoCode(params: IValidatePromoCodeParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.ValidatePromoCode,null,
              {params, headers: { ...getHeaders() } });
              if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new ValidatePromocodeResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new ValidatePromocodeResponse([]);
            }
            return new ValidatePromocodeResponse(res.data);
    }
    async GetOfferDetailsByPromoCode(params: IGetOfferDetailsByPromoCodeParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetOfferDetailsByPromoCode,
             null,
             {params, headers: { ...getHeaders() } });
             if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new ViewPromocodeOfferResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new ViewPromocodeOfferResponse([]);
            }
            return new ViewPromocodeOfferResponse(res.data);
    }
    async LovDetails_get(): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.LovDetails_get, {},
            { headers: { ...getHeaders() } });
        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new XpLeadLovResponse([]);
        }
        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new XpLeadLovResponse([]);
        }
        return new XpLeadLovResponse(res.data.Ds);
    }
    async InsertCustomerLeadInfo(params: IInsertCustomerLeadInfoParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.InsertCustomerLeadInfo, params,
             { headers: { ...getHeaders() } });
             return {
                Msg: res?.data?.Msg?.en || '',
                ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
                NoOfRecord: res?.data?.NoOfRecord || 0,
              };
    }
    async GetQuotationDetailsByLeadId(params: IGetQuotationDetailsByLeadIdParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetQuotationDetailsByLeadId, null,
             { params, headers: { ...getHeaders() } });
             if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new XpLeadQuotationDetailResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new XpLeadQuotationDetailResponse([]);
            }
            return new XpLeadQuotationDetailResponse(res.data.Ds);
    }
    async GetEshambandhOrderDetails(params: IGetOrderDetailsParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetEshambandhOrderDetails, null,
             { params, headers: { ...getHeaders() } });
             if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new XpOrderDetailsResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new XpOrderDetailsResponse([]);
            }
            return new XpOrderDetailsResponse(res.data.Ds);
    }
    async MakeLeadCallToPainterAPI(params: IMakeCallParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.MakeCall, params,
             {headers: { ...getHeaders() } });
             return {
                Msg: res?.data?.Msg?.en || '',
                ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
                NoOfRecord: res?.data?.NoOfRecord || 0,
              };
    }
    async GetXCLeadType(): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetXCLeadType, null,
             {headers: { ...getHeaders() } });
            if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new XpLeadTypeListResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new XpLeadTypeListResponse([]);
            }
            return new XpLeadTypeListResponse(res.data.Ds);
    }
    async GetXCLeadDashBoard(params: IGetXCLeadDashBoardDataParams): Promise<any> {
        const res = await this.privateHttp.post<any>(ALL_ENDPOINTS.GetXCLeadDashBoard, null,
             { params, headers: { ...getHeaders() } });
             if (
                !res?.data ||
                !res.data.UserValid ||
                res.data.UserValid.ValidUserYN !== 'Y'
            ) {
                return new XpLeadDashboardListResponse([]);
            }
            if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
                return new XpLeadDashboardListResponse([]);
            }
            return new XpLeadDashboardListResponse(res.data.Ds);
    }
}