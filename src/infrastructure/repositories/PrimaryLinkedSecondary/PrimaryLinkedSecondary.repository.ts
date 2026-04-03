import { Detail, History, I_SchemeLRPDlrSmry_Request, I_SchemeLRPDlrSmry_Response, I_SearchPaintsScheme_Request, I_SearchPaintsScheme_Res, I_ValidateOTPSchemes, I_ValidateOTPSchemes_Response, IPrimaryLinkedSecondary } from "../../../domain/repositories/IPrimaryLinkedSecondaryRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";
import { I_SCHEME_OTP_VALIDATE_RES, I_SchemeLRPDlr, I_SchemeLRPDlrSmry_Res, I_SchemeResponse } from "./Linkedinterface";

export class PrimaryLinkedSecondaryRepo implements IPrimaryLinkedSecondary {
    private readonly privateHttpWithHeaders: PrivateHTTP;

    constructor() {
        this.privateHttpWithHeaders = new PrivateHTTP({ allowHeaders: true });
    }

    async SchemeLRPDlrSmry(data: I_SchemeLRPDlrSmry_Request): Promise<I_SchemeLRPDlrSmry_Response> {
        const res = await this.privateHttpWithHeaders.post<I_SchemeLRPDlrSmry_Res>(ALL_ENDPOINTS.SchemeLRPDlrSmry, {}, { params: data });
        const resData = res.data?.Ds as I_SchemeLRPDlr || [];
        return {
            details: resData.Table as Detail[],
            history: resData.Table1 as History[]
        }
    }

    async SchemeLRPsearchPntr(data: I_SearchPaintsScheme_Request): Promise<I_SearchPaintsScheme_Res | any> {
        const res = await this.privateHttpWithHeaders.post<any>(ALL_ENDPOINTS.SchemeLRPsearchPntr, {}, { params: data });
        const resData = res.data?.Ds;
        if (resData) {
            return resData.Table && resData.Table[0] || null
        } else {
            return null
        }
    }

    async SchemeLRPvalidateOTP(data: I_ValidateOTPSchemes): Promise<I_ValidateOTPSchemes_Response> {
        const res = await this.privateHttpWithHeaders.post<I_SCHEME_OTP_VALIDATE_RES>(ALL_ENDPOINTS.SchemeLRPValidateOTP, {}, { params: data });
        const resData = res.data?.Ds as I_SchemeResponse;
        return resData.Table && resData.Table[0] || null
    }
}