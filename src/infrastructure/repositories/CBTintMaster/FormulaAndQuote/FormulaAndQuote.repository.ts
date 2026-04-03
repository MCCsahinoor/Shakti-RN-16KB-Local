import { CheckAccessEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/CheckAccess.entities";
import { FormulaGenerateEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/FormulaGenerate.entities";
import { ProductListEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/ProductList.entities";
import { ShadecardEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/Shadecard.entities";
import { ShadeSearchEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/ShadeSearch.entities";
import { SKUListEntities } from "../../../../domain/entities/CBTintMaster/FormulaAndQuote/SKUList.entities";
import { I_CheckAccess_Req, I_CheckAccess_Res, I_GetFormulaData_Request, I_GetFormulaData_Res, I_GetPackSize_Request, I_GetPackSize_Res, I_GetProductList_Request, I_GetProductList_Res, I_GetShadecard_Vr1_Request, I_ShadeSearch_Request, I_ShadeSearch_Res, IFormulaAndQuoteRepositories, IQuotationLogDetailsFinalResponse } from "../../../../domain/repositories/CBTintMaster/IFormulaAndQuoteRepositories";
import { ALL_ENDPOINTS } from "../../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../../adopter/http/PrivateHttp";
import { CREATE_FORMDATA } from "../../../services/network/network";
import { I_CheckAccess_Response, I_GetFormulaData_Response, I_GetPackSize_Response, I_GetProductList_Response, I_GetShadecard_Vr1_Response, I_ShadeSearch_Response } from "./FormulaAndQuote.interface";


export class FormulaAndQuoteRepository implements IFormulaAndQuoteRepositories {

    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async getShadecard(data: I_GetShadecard_Vr1_Request): Promise<IQuotationLogDetailsFinalResponse> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetShadecard_Vr1_Response>(ALL_ENDPOINTS.GetShadecard, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new ShadecardEntities(item)) : [],
        };
    }

    async getShadeSearch(data: I_ShadeSearch_Request): Promise<I_ShadeSearch_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_ShadeSearch_Response>(ALL_ENDPOINTS.GetShadeSearch, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new ShadeSearchEntities(item)) : [],
        };
    }

    async getProductList(data: I_GetProductList_Request): Promise<I_GetProductList_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetProductList_Response>(ALL_ENDPOINTS.getCBProductList, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new ProductListEntities(item)) : [],
        };
    }

    async getPackSize(data: I_GetPackSize_Request): Promise<I_GetPackSize_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetPackSize_Response>(ALL_ENDPOINTS.GetPackSize, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new SKUListEntities(item)) : [],
        };
    }

    async GetFormulaData(data: I_GetFormulaData_Request): Promise<I_GetFormulaData_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_GetFormulaData_Response>(ALL_ENDPOINTS.GetFormula, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new FormulaGenerateEntities(item)) : [],
        };
    }


    async CheckAccess(data: I_CheckAccess_Req): Promise<I_CheckAccess_Res> {
        const formData = data ? CREATE_FORMDATA(data) : null;
        const res = await this.privateHttp.post<I_CheckAccess_Response>(ALL_ENDPOINTS.ValidateAccess, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        const mainData = res.data;
        return {
            NoOfRecord: mainData?.NoOfRecord ?? 0,
            Msg: mainData?.Msg?.en ?? '',
            ValidUserYN: mainData?.UserValid.ValidUserYN ?? '',
            data: mainData?.Ds && mainData?.Ds.length > 0 ? mainData?.Ds[0].Value.map((item: any) => new CheckAccessEntities(item)) : [],
        };
    }
}

