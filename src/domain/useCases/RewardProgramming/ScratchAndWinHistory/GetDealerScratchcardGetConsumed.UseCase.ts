import { I_Get_Dealer_Scratch_card_Get_Consumed_Request, IRewardProgrammingRepository } from "../../../repositories/IRewardProgrammingRepository";
export class GetDealerScratchcardGetConsumedUseCase {
    constructor(private readonly DealerScratchcardGetConsumedList: IRewardProgrammingRepository) { }
    async execute(data: I_Get_Dealer_Scratch_card_Get_Consumed_Request): Promise<any> {
        return await this.DealerScratchcardGetConsumedList.GetDealerScratchcardGetConsumed(data);
    }
}