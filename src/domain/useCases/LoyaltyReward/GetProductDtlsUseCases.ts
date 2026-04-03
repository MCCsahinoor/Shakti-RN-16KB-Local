
import { IGetProductDetailsParams, ILoyaltyRewardRepository } from '../../repositories/ILoyaltyRewardRepository';


export class GetProductDtlsUseCase {
    constructor(
        private readonly loyaltyRewardRepository: ILoyaltyRewardRepository,
    ) { }

    async execute(params: IGetProductDetailsParams): Promise<any> {
        return this.loyaltyRewardRepository.getProductDtls(params);
    }

}
