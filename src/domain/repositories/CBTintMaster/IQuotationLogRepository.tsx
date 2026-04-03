import { QuotationLog } from "../../entities/CBTintMaster/QuotationLog/QuotationLog.entities";
import { QuotationLogDetailsEntities } from "../../entities/CBTintMaster/QuotationLog/QuotationLogDetails.entities";

export interface IQuotationLogReq {
    frm_dt: string,
    to_dt: string,
    keyword: string,
}

export interface IQuotationLogFinalResponse {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: QuotationLog[],
}

export interface IQuotationLogDetailsReq {
    eh_id: string
}

export interface IQuotationLogDetailsFinalResponse {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: QuotationLogDetailsEntities[],
}

export interface IQuotationEstimateInsertRes {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: [],
}


export interface IQuotationEstimateInsertReq {
    hdr_id: string,
    dealer_code: string,
    cust_name: string,
    cust_mobile: string,
    jsonstr: string,
}

export interface IQuotationLogRepositories {
    getQuotationLog(data: IQuotationLogReq): Promise<IQuotationLogFinalResponse>
    getQuotationLogDetails(data: IQuotationLogDetailsReq): Promise<IQuotationLogDetailsFinalResponse>
    quotationEstimateInsert(data: IQuotationEstimateInsertReq): Promise<IQuotationEstimateInsertRes>
} 