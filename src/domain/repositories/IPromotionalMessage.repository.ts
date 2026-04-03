export interface I_reqData {
    dealer_code: string,
    isLogin: string,
}

export interface I_PromotionalMessageDataResponse {
    NoOfRecord: number,
    data: any,
    Msg: string,
    isValidUser: string,
}

export interface I_reqDataVideoViewLog {
    dlr_code: string,
    pv_id: number,
}

export interface I_VideoViewLogInsert {
    NoOfRecord: number,
    data: any,
    Msg: string,
    isValidUser: string,
}


export interface IPromotionalMessage {
    GetMessageList(data: I_reqData): Promise<I_PromotionalMessageDataResponse>
    VideoViewLogInsert(data: I_reqDataVideoViewLog): Promise<I_VideoViewLogInsert>
}
