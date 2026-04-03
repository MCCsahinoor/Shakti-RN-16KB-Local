import { I_CN_Details_Request, ITrialCouponsRepository } from "../../repositories/ITrialCoupons";
export class CNDetailsUseCase {
    constructor(private readonly CNDetailsData: ITrialCouponsRepository) { }
    async execute(cNDetailsData: I_CN_Details_Request): Promise<any> {
        return await this.CNDetailsData.CNDetails(cNDetailsData);
    }
}