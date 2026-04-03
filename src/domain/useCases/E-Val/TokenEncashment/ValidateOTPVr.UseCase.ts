import { I_Validate_OTP_Vr_Request, IEValRepository } from "../../../repositories/IEValRepository";

export class ValidateOTPVrUseCase {
    constructor(private readonly ValidateData: IEValRepository) { }
    async execute(validatedata: I_Validate_OTP_Vr_Request): Promise<any> {
        return await this.ValidateData.ValidateOTPVr2(validatedata);
    }
}