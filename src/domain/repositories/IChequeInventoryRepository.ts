import {ChequeInventoryResponse} from '../entities/AccountsWithBerger/ChequeInventoryResponse.entities';
import {SiteListResponse} from '../entities/AccountsWithBerger/SiteListResponse.entities';
import {ChequeListResponse} from '../entities/AccountsWithBerger/ChequeListResponse.entities';

export interface IGetDlrListParams {
  dealerCode: string;
  childCode: string;
  pgNo: string;
}

export interface IGetSiteListParams {
  dealerCode: string;
  childCode: string;
  pgNo: string;
}

export interface IGetChqListParams {
  billTo: string;
}

export interface IChequeInventoryRepository {
  GetDlrList(credentials: IGetDlrListParams): Promise<ChequeInventoryResponse>;
  GetSiteList(credentials: IGetSiteListParams): Promise<SiteListResponse>;
  GetChqList(credentials: IGetChqListParams): Promise<ChequeListResponse>;
}
