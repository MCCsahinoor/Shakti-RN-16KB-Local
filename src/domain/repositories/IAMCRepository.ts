export interface IBookingWiseAMCListParams {
  dlrCode: string;
  finYear: string;
}

export interface IUpdateDealerAMCConfirmationParams {
  AmcId: string;
  DealerConfirmationYN: string;
}

export interface IAMCRepository {
  getFinYear(): Promise<any>;
  getBookingWiseAMCList(params: IBookingWiseAMCListParams): Promise<any>;
  UpdateDealerAMCConfirmation(
    params: IUpdateDealerAMCConfirmationParams,
  ): Promise<any>;
}
