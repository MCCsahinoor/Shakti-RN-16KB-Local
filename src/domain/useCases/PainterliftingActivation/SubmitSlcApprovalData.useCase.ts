import { I_SubmitSlcApprovalData_Request, I_SubmitSlcApprovalData_Res, IPainterliftingActivationRepository } from "../../repositories/IPainterliftingActivationRepository";

export class SubmitSlcApprovalDataUseCase {
    constructor(private readonly painterliftingActivationRepository: IPainterliftingActivationRepository) { }

    async execute(data: I_SubmitSlcApprovalData_Request): Promise<I_SubmitSlcApprovalData_Res> {
        return await this.painterliftingActivationRepository.SubmitSlcApprovalData(data);
    }
}