import { OutStandingDetailsList, OutStandingListPageIgnation } from "../entities/OutStandingDetails/OutStandingDetailsList";

export interface IOutStandingTypeRepository {
    getOutStandingTypeList(): Promise<any>;
    getRetailerList(params: IGetRetailerListParams): Promise<any>;
    getDashboardSalesOSTrx(params: IGetDashboardSalesOSTrxParams): Promise<any>


}

export interface IGetRetailerListParams {
    dealerCode: string;
}

export interface IGetDashboardSalesOSTrxParams {
    dealerCode: string;
    childCode: string;
    indicator: string;
    slabId: string;
    pgNo: number;
}

export interface IOutStandingListDataAll {
    NoOfRecord: number;
    Msg: string;
    ValidUserYN: string;
    OutStandingDetailsListData: OutStandingDetailsList[];
    PageIgnationData: OutStandingListPageIgnation[]


}
