import { I_Pending_CN_List_Request, IEValRepository } from "../../../repositories/IEValRepository";

export class PendingCNListVrUseCase {
    constructor(private readonly PendingCNListData: IEValRepository) { }
    async execute(PendingCNData: I_Pending_CN_List_Request): Promise<any> {
        return await this.PendingCNListData.PendingCNListVr1(PendingCNData);
    }
}