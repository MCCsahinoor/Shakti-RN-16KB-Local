import { I_ValidateOTPSchemes, I_ValidateOTPSchemes_Response, IPrimaryLinkedSecondary } from "../../repositories/IPrimaryLinkedSecondaryRepository";

export class SchemeValidateOTPUseCase {
    constructor(private readonly SchemeLRPvalidateOTP: IPrimaryLinkedSecondary) { }
    
    async execute(data: I_ValidateOTPSchemes): Promise<I_ValidateOTPSchemes_Response> { 
        return await this.SchemeLRPvalidateOTP.SchemeLRPvalidateOTP(data);
    }
}