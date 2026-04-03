import { I_Pending_CN_List_Requrest, ITrialCouponsRepository } from "../../repositories/ITrialCoupons";
export class PendingCNListUseCase {
    constructor(private readonly PendingCNListData: ITrialCouponsRepository) { }
    async execute(pendingCNListData: I_Pending_CN_List_Requrest): Promise<any> {
        return await this.PendingCNListData.PendingCNList(pendingCNListData);
    }
}