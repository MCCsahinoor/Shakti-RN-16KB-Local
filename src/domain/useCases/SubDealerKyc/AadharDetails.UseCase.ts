import { I_SubDealerKycaadharDetails_Request, ISubDealerKycRepository } from "../../repositories/ISubDealerKycRepository";

export class GetAadharCardDetailsUseCase {
    constructor(private readonly KycData: ISubDealerKycRepository) { }

    async execute(data: I_SubDealerKycaadharDetails_Request): Promise<any> {
        return await this.KycData.getSubDealerKycAadharDetails(data);
    }
}