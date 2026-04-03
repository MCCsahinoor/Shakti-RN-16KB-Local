import { ISiteMaterialApprovalRepository } from "../../repositories/ISiteMaterialApprovalRepository";

export class GetMappingValueApprovalLovDtlsUseCase {
    constructor(private readonly lovData: ISiteMaterialApprovalRepository) { }
    async execute(): Promise<any> {
        return await this.lovData.GetMappingValueApprovalLovDtls();
    }
}