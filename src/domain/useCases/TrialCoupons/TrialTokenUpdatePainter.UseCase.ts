import { TrialCouponsRepository } from "../../../infrastructure/repositories/TrialCoupons/TrialCouponsRepository";
import { I_Trial_Token_Update_Painter_Request, } from "../../repositories/ITrialCoupons";

export class TrialTokenUpdatePainterUseCase {
    private readonly TrialCouponsRepository: TrialCouponsRepository;

    constructor(TrialCouponsRepository: TrialCouponsRepository) {
        this.TrialCouponsRepository = TrialCouponsRepository;
    }

    async execute(reqData: I_Trial_Token_Update_Painter_Request): Promise<any> {
        return this.TrialCouponsRepository.TrialTokenUpdatePainter(reqData);
    }
}