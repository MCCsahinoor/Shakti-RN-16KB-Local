export interface IInvoiceConfigurationRepository {
  DistConfigureInsertUpdate(
    params: IDistConfigureInsertUpdateParams,
  ): Promise<any>;
  DistConfigureGetDetails(params: IDistConfigureGetDetailsParams): Promise<any>;
}

export interface IDistConfigureInsertUpdateParams {
  jsonstr: any;
}

export interface IDistConfigureGetDetailsParams {
  dist_code: string;
}
