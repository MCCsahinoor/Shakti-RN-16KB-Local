import { TrialCouponsRepository } from "../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository";
import { I_Validate_Trial_Token_Request, ITrialCouponsRepository } from "../../repositories/ITrialCoupons";

// export class ValidateTrialTokenUseCase {

//     private readonly TrialCouponsRepository: TrialCouponsRepository;

//     constructor(TrialCouponsRepository: TrialCouponsRepository) {
//         this.TrialCouponsRepository = TrialCouponsRepository;
//     }

//     async execute(reqData: I_Validate_Trial_Token_Request): Promise<any> {
//         return this.TrialCouponsRepository.ValidateTrialToken(reqData);
//     }
// }

export class ValidateTrialTokenUseCase {
    constructor(private readonly scanData: ITrialCouponsRepository) { }
    async execute(ScanData: I_Validate_Trial_Token_Request): Promise<any> {
        return await this.scanData.ValidateTrialToken(ScanData);
    }
}