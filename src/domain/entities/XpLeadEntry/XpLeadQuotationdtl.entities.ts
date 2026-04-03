import { XpLeadOrderHeaderListResponse } from "./XpLeadOrderHeaderList.entities";
import { XpLeadQuotationListResponse } from "./XpLeadQuotationList.entities";
import { XpOrderListResponse } from "./XpOrderList.entities";

export class XpLeadQuotationDetailResponse {
    private readonly quotationList: XpLeadQuotationListResponse[];
  //  private readonly orderList: XpOrderListResponse[];
    private readonly orderHeaderList: XpLeadOrderHeaderListResponse[];
    constructor(data: any[]) {
        this.quotationList = data.find
        (item => item.Key === 'Table0')?.Value?.map
        ((item: any) => new XpLeadQuotationListResponse(item)) || [];
        this.orderHeaderList = data.find
        (item => item.Key === 'Table1')?.Value?.map
        ((item: any) => new XpLeadOrderHeaderListResponse(item)) || [];
    }
    public get QuotationList(): XpLeadQuotationListResponse[] {
        return this.quotationList;
    }
    public get OrderHeaderList(): XpLeadOrderHeaderListResponse[] {
        return this.orderHeaderList;
    }
}