import { I_Order_Approve_Reject_Request, I_Order_Approve_Reject_Response, IOrderAcceptanceRepository } from "../../repositories/IOrderAcceptanceRepository";

export class OrderApproveRejectUseCase {
    constructor(private readonly OrderAcceptanceRepository: IOrderAcceptanceRepository) { }

    async execute(data: I_Order_Approve_Reject_Request): Promise<I_Order_Approve_Reject_Response> {
        return await this.OrderAcceptanceRepository.OrderApproveReject(data);
    }
}
