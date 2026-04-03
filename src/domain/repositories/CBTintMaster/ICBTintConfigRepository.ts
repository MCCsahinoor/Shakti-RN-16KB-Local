import { GetConfigDetailsEntities } from "../../entities/CBTintMaster/CBTintConfig/CBTintConfig.entities";
import { ConfigBaseEntities } from "../../entities/CBTintMaster/CBTintConfig/ConfigBase.entities";

export interface I_GetConfigDetails_Req {
    dealer_code: string,
}


export interface I_GetConfigDetails_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    defaultMargin: GetConfigDetailsEntities[],
    otherMargin: GetConfigDetailsEntities[],
}

export interface I_InsertConfigDetails_Req {
    dealer_code: string,
    jsonstr: string,
}

export interface I_InsertConfigDetails_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: [],
}

export interface I_GetConfigBase_Req {
    dealer_code: string,
}

export interface I_GetConfigBase_Res {
    NoOfRecord: number,
    Msg: string,
    ValidUserYN: string,
    data: ConfigBaseEntities[],
}

export interface ICBTintConfigRepository {
    GetConfigDetails(data: I_GetConfigDetails_Req): Promise<I_GetConfigDetails_Res>
    InsertConfigDetails(data: I_InsertConfigDetails_Req): Promise<I_InsertConfigDetails_Res>
    GetConfigBase(data: I_GetConfigBase_Req): Promise<I_GetConfigBase_Res>
} 