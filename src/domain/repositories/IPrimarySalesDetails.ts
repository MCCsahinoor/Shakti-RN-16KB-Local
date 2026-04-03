export interface I_Get_Dashboard_Sales_Request {
    dealerCode: string;
    childCode: string;
    asOnDate: string;
    type: string;
    indicator: string;
    toDate: string;
}

export interface I_Get_Dashboard_Sales_Product_Level_Request {
    dealerCode: string;
    childCode: string;
    asOnDate: string;
    type: string;
    indicator: string;
    toDate: string;
}

export interface I_Get_Dashboard_Sales_Invoice_Level_Request {
    dealerCode: string;
    childCode: string;
    asOnDate: string;
    type: string;
    indicator: string;
    toDate: string;
}

export interface IPrimarySalesDetailsRepository {
    GetDashboardSales(data: I_Get_Dashboard_Sales_Request): Promise<any>;
    GetDashboardSalesProductLevel(data: I_Get_Dashboard_Sales_Product_Level_Request): Promise<any>;
    GetDashboardSalesInvoiceLevel(data: I_Get_Dashboard_Sales_Invoice_Level_Request): Promise<any>;
}
