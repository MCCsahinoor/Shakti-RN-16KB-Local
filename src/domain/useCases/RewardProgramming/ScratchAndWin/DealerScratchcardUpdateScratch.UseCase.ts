import { I_Dealer_Scratch_card_Update_Scratch_Request, IRewardProgrammingRepository } from "../../../repositories/IRewardProgrammingRepository";
export class DealerScratchcardUpdateScratchUseCase {
    constructor(private readonly DealerScratchcardUpdateScratchList: IRewardProgrammingRepository) { }
    async execute(data: I_Dealer_Scratch_card_Update_Scratch_Request): Promise<any> {
        return await this.DealerScratchcardUpdateScratchList.DealerScratchcardUpdateScratch(data);
    }
}