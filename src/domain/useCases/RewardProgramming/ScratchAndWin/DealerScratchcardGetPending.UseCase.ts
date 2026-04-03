import { IRewardProgrammingRepository } from "../../../repositories/IRewardProgrammingRepository";
export class DealerScratchcardGetPendingUseCase {
    constructor(private readonly DealerScratchcardGetPendingList: IRewardProgrammingRepository) { }
    async execute(): Promise<any> {
        return await this.DealerScratchcardGetPendingList.DealerScratchcardGetPending();
    }
}