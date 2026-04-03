export interface IDNStatement194RRepository {
  getDNDetails(params: IGetDNDetailsParams): Promise<any>;
}

export interface IGetDNDetailsParams {
  DealerCode: string;
  YearMonth: string;
}
