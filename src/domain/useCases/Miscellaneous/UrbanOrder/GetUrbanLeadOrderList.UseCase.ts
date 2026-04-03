import { I_Get_Urban_Lead_Order_List_Request, IMiscellaneousRepository } from "../../../repositories/IMiscellaneousRepository";

export class GetUrbanLeadOrderListUseCase {
    constructor(private readonly UrbanLeadOrderListdata: IMiscellaneousRepository) { }
    async execute(urbanLeadOrderListdata: I_Get_Urban_Lead_Order_List_Request): Promise<any> {
        return await this.UrbanLeadOrderListdata.GetUrbanLeadOrderList(urbanLeadOrderListdata);
    }
}