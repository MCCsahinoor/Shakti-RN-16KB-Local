import { I_CN_List_Request, ITrialCouponsRepository } from "../../repositories/ITrialCoupons";
export class CNListUseCase {
    constructor(private readonly CNListData: ITrialCouponsRepository) { }
    async execute(cNListData: I_CN_List_Request): Promise<any> {
        return await this.CNListData.CNList(cNListData);
    }
}