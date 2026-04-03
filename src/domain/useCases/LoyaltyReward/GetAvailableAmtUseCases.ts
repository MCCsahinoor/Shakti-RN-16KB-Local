
import { ILoyaltyRewardRepository } from '../../repositories/ILoyaltyRewardRepository';


export class GetAvailableAmtUseCase {

    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(): Promise<any> {
        return this.loyaltyRewardRepository.getAvailableAmt();
    }
}
