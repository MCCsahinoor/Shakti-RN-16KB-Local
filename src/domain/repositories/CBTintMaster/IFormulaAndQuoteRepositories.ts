import { CheckAccessEntities } from "../../entities/CBTintMaster/FormulaAndQuote/CheckAccess.entities";
import { FormulaGenerateEntities } from "../../entities/CBTintMaster/FormulaAndQuote/FormulaGenerate.entities";
import { ProductListEntities } from "../../entities/CBTintMaster/FormulaAndQuote/ProductList.entities";
import { ShadecardEntities } from "../../entities/CBTintMaster/FormulaAndQuote/Shadecard.entities";
import { ShadeSearchEntities } from "../../entities/CBTintMaster/FormulaAndQuote/ShadeSearch.entities";
import { SKUListEntities } from "../../entities/CBTintMaster/FormulaAndQuote/SKUList.entities";

export interface I_GetShadecard_Vr1_Request {
    dealer_code: string,
    clr_code: string,
    clr_name: string,
    prd_code: string,
}

export interface IQuotationLogDetailsFinalResponse {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: ShadecardEntities[],
}

export interface I_ShadeSearch_Request {
    dealer_code: string,
    keyword: string,
    shade_card: string,
    prd_code: string,
}

export interface I_ShadeSearch_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: ShadeSearchEntities[],
}


export interface I_GetProductList_Request {
    dealer_code: string,
    clr_code: string,
    clr_name: string,
    shd_card: string,
    keyword: string
}

export interface I_GetProductList_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: ProductListEntities[],
}

export interface I_GetPackSize_Request {
    dealer_code: string,
    base: string
}


export interface I_GetPackSize_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: SKUListEntities[],
}

export interface I_GetFormulaData_Request {
    dealer_code: string,
    clr_code: string,
    clr_name: string,
    prd: string,
    sku: string
}

export interface I_GetFormulaData_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: FormulaGenerateEntities[],
}

export interface I_CheckAccess_Req {
    dealer_code: string,
}
export interface I_CheckAccess_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: CheckAccessEntities[],
}
export interface IFormulaAndQuoteRepositories {
    getShadecard(data: I_GetShadecard_Vr1_Request): Promise<IQuotationLogDetailsFinalResponse>
    getShadeSearch(data: I_ShadeSearch_Request): Promise<I_ShadeSearch_Res>
    getProductList(data: I_GetProductList_Request): Promise<I_GetProductList_Res>
    getPackSize(data: I_GetPackSize_Request): Promise<I_GetPackSize_Res>
    GetFormulaData(data: I_GetFormulaData_Request): Promise<I_GetFormulaData_Res>
    CheckAccess(data: I_CheckAccess_Req): Promise<I_CheckAccess_Res>
} 