export interface IValueTokenEncashmentReq {
    Dlr_Code: string;
    ValueTokenKey: string;
    PainterMobile: string;
    PainterName: string;
}

export interface IValueTokenEncashmentRes {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    SfTokenType: string;
    UsedToken: number;
    ExtraString: string;
}

export interface IValueTokenEncashmentRepository {
    ValueTokenScan(reqData: IValueTokenEncashmentReq): Promise<IValueTokenEncashmentRes>;
}