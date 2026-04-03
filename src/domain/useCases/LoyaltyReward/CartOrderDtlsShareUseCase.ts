import { ILoyaltyRewardRepository, ISendCardsMailResponse } from '../../repositories/ILoyaltyRewardRepository';


export class ShareOrderDtlsUseCase {
    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(): Promise<ISendCardsMailResponse> {
        return this.loyaltyRewardRepository.SendCardsMail();
    }

}