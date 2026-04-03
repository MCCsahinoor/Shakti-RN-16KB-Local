import { I_Get_Order_Details_Request, IOrderAcceptanceRepository } from "../../repositories/IOrderAcceptanceRepository";

export class GetOrderDetailsUseCase {
    constructor(private readonly OrderDetailsData: IOrderAcceptanceRepository) { }
    async execute(orderDetailsData: I_Get_Order_Details_Request): Promise<any> {
        return await this.OrderDetailsData.GetOrderDetails(orderDetailsData);
    }
}