import { IMiscellaneousRepository, I_Urban_Lead_Order_Confirmation_Request, I_Urban_Lead_Order_Confirmation_Response } from "../../../repositories/IMiscellaneousRepository";

export class UrbanLeadOrderConfirmationUseCase {
    constructor(private readonly UrbanLeadOrderConfirmationRepository: IMiscellaneousRepository) { }

    async execute(data: I_Urban_Lead_Order_Confirmation_Request): Promise<I_Urban_Lead_Order_Confirmation_Response> {
        return await this.UrbanLeadOrderConfirmationRepository.UrbanLeadOrderConfirmation(data);
    }
}
