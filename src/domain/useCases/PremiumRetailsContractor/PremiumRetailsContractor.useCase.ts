import { PremiumRetailsContractorRepository } from "../../../infrastructure/repositories/PremiumRetailsContractor/PremiumRetailsContractor.repository";
import { IPremiumRetailsContractorCredentials } from "../../repositories/IPremiumRetailsContractorRepository";

export class PremiumRetailsContractorUseCase {
    constructor(private readonly PremiumRetailsContractor: PremiumRetailsContractorRepository) { }

    async execute(credentials: IPremiumRetailsContractorCredentials): Promise<any> {
        return await this.PremiumRetailsContractor.PremiumRetailsContractorList(credentials);
    }
} 