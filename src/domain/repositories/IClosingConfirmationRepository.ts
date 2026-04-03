import {YearMonthResponse} from '../entities/AccountsWithBerger/YearMonthResponse.entities';
import {BalVr1Response} from '../entities/AccountsWithBerger/BalVr1Response.entities';

export interface IClosingConfirmationRepository {
  getYearMonth(): Promise<YearMonthResponse>;
  getBalVr1(params: IGetBalVr1Params): Promise<BalVr1Response>;
  insertClosingConfirmation(
    params: IInsertClosingConfirmationParams,
  ): Promise<any>;
  getHistory(params: IGetHistoryParams): Promise<any>;
  getBalListBillToLvl(params: IGetBalListBillToLvlParams): Promise<any>;
}
export interface IGetBalVr1Params {
  DealerCode: string;
  YR: string;
  MNTH: string;
}
export interface IInsertClosingConfirmationParams {
  DealerCode: string;
  Year: string;
  Month: string;
  ClosingConfirmationJson: any;
}
export interface IGetHistoryParams {
  DealerCode: string;
  Year: string;
  Month: string;
}

export interface IGetBalListBillToLvlParams {
  DealerCode: string;
  YR: string;
  MNTH: string;
}
