import { CreditNotesData, CreditNotesListPageIgnation } from "../entities/CreditNotes/CreditNotesList";

export interface IGetRetailerListParams {
    dealerCode: string;
}


export interface ICreditNotesListDataAll {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    CreditListData: CreditNotesData[];
    PageIgnationData: CreditNotesListPageIgnation[]


}

export interface ICreditNotesListRequestParams {
  dealerCode:  string;
  childCode: string;
  asOnDate: string;
  toDate:string | undefined;
  type: string;
  indicator: string;
  repType: string;
  pgNo: number;
}



export interface ICreditNotesListRepository {
    getCreditNotesTypeList(): Promise<any>;
    getRetailerList(params: IGetRetailerListParams): Promise<any>;
    getDashboardSalesTrxList(params: ICreditNotesListRequestParams): Promise<any>


}