export interface IDistributorCN85Params {
  dlrCode: string;
}

export interface IBookingWiseCN85Params {
  dlrCode: string;
  FromDate: string;
  ToDate: string;
}

export interface ICN85Repository {
  getDistributorCN85Data(params: IDistributorCN85Params): Promise<any>;
  getBookingWiseCN85Data(params: IBookingWiseCN85Params): Promise<any>;
}
