export interface ICCDistDespatchHistoryRepository {
  MappingGetList(params: IMappingGetListParams): Promise<any>;
  DespatchGetHistory(params: IDespatchGetHistoryParams): Promise<any>;
  DespatchGetDetail(params: IDespatchGetDetailParams): Promise<any>;
}

export interface IDespatchGetHistoryParams {
  dist_code: string;
  fdate: string;
  tdate: string;
  url: string;
  sd_id: string;
  inv_type: string;
}

export interface IDespatchGetDetailParams {
  hdr_id: string;
  url: string;
}

export interface IMappingGetListParams {
  DealerCode: string;
  Keyword: string;
}
