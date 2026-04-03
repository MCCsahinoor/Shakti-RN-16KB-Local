export interface IValueTokenCNRepository {
  CNListVr1(params: IValueTokenCNParams): Promise<any>;
  CNDetails(params: ICNDetailsParams): Promise<any>;
  PendingCNListVr1(params: IPendingCNListVr1Params): Promise<any>;
}

export interface IValueTokenCNParams {
  Dlr_Code: string;
  frm_dt: string;
  to_dt: string;
}
export interface ICNDetailsParams {
  cn_id: string;
  Dlr_Code: string;
}

export interface IPendingCNListVr1Params {
  Dlr_Code: string;
}
