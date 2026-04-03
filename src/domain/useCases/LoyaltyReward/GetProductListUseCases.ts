import { ILoyaltyRewardRepository } from "../../repositories/ILoyaltyRewardRepository";


export class GetProductListUseCase {
    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(): Promise<any> {
        return this.loyaltyRewardRepository.getProductList();
    }
}