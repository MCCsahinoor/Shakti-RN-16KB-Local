import { I_Get_Order_List_Request, IOrderAcceptanceRepository } from "../../repositories/IOrderAcceptanceRepository";

export class GetOrderListUseCase {
    constructor(private readonly OrderListData: IOrderAcceptanceRepository) { }
    async execute(orderListData: I_Get_Order_List_Request): Promise<any> {
        return await this.OrderListData.GetOrderList(orderListData);
    }
}