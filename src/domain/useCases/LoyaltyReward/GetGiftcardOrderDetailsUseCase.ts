import { OrderDtlsResponse } from "../../entities/LoyaltyReward/OrderDtls.entities";
import { ILoyaltyRewardRepository } from "../../repositories/ILoyaltyRewardRepository";


export class GetOrderDetailsUseCase {
    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(): Promise<OrderDtlsResponse> {
        return this.loyaltyRewardRepository.getOrderDetails();
    }
}