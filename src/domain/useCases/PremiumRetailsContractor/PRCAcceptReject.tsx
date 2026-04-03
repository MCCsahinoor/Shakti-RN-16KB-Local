import { PremiumRetailsContractorRepository } from "../../../infrastructure/repositories/PremiumRetailsContractor/PremiumRetailsContractor.repository";
import { IPremiumRetailsContractorAcceptRejectCredentials, IPremiumRetailsContractorAcceptRejectResponse } from "../../repositories/IPremiumRetailsContractorRepository";

export class PRCAcceptRejectUseCase {
    constructor(private readonly PRCAcceptReject: PremiumRetailsContractorRepository) { }

    async execute(credentials: IPremiumRetailsContractorAcceptRejectCredentials): Promise<IPremiumRetailsContractorAcceptRejectResponse> {
        return await this.PRCAcceptReject.InsertPremierRetailContractorAcceptReject(credentials);
    }
} 