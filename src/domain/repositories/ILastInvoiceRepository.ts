import { CreditNotesDetails } from "../entities/DashboardDetails/CreditNotesDetails";
import { DashboardSalesTrxListResponse } from "../entities/DashboardDetails/DashboardSalesTrxListResponse";
import { DebitNotesDetails } from "../entities/DashboardDetails/DebitNotesDetails";
export interface I_Get_Dashboard_Sales_Trx_List_Request {
    dealerCode: string;
    childCode: string;
    asOnDate: string;
    toDate: string;
    type: string;
    indicator: string;
    repType: string;
    pgNo: number;
}

export interface I_Get_Credit_Notes_Details_Request {
    dealerCode: string;
    TrxNo: string;
}
export interface I_Get_Credit_Notes_Details_res {
    creditNotesDetails: CreditNotesDetails[]
}

export interface I_Get_Debit_Notes_Details_Request {
    dealerCode: string;
    TrxNo: string;
}

export interface I_Get_Debit_Notes_Details_res {
    debitNotesDetails: DebitNotesDetails[]
}

export interface ILastInvoiceRepository {
    GetDashboardSalesTrxList(credentials: I_Get_Dashboard_Sales_Trx_List_Request): Promise<DashboardSalesTrxListResponse>;
    GetCreditNotesDetails(data: I_Get_Credit_Notes_Details_Request): Promise<I_Get_Credit_Notes_Details_res>;
    GetDebitNotesDetails(data: I_Get_Debit_Notes_Details_Request): Promise<I_Get_Debit_Notes_Details_res>;
}




