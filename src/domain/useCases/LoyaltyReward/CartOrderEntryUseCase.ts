
import { ILoyaltyRewardRepository, ISubmitOrderDetailsParams, ISubmitOrderDetailsResponse } from '../../repositories/ILoyaltyRewardRepository';


export class CartOrderEntryUseCase {
    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(params: ISubmitOrderDetailsParams): Promise<ISubmitOrderDetailsResponse> {
        return this.loyaltyRewardRepository.SubmitOrderDetails(params);
    }

}