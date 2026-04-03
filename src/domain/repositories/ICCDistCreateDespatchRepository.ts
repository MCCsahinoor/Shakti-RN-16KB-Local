export interface IDespatchGetListParams {
  dist_code: string;
  fdate: string;
  tdate: string;
  url: string;
}

export interface ICCDistCreateDespatchRepository {
  DespatchGetList(params: IDespatchGetListParams): Promise<any>;
}
