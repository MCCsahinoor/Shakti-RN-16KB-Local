import { I_Update_Stite_Material_Val_Approve_Reject_Request, I_Update_Stite_Material_Val_Approve_Reject_Response, ISiteMaterialApprovalRepository } from "../../repositories/ISiteMaterialApprovalRepository";

export class UpdateStiteMaterialValApproveRejectUseCase {
    constructor(private readonly UpdateStiteMaterialValApproveRejectData: ISiteMaterialApprovalRepository) { }

    async execute(data: I_Update_Stite_Material_Val_Approve_Reject_Request): Promise<I_Update_Stite_Material_Val_Approve_Reject_Response> {
        return await this.UpdateStiteMaterialValApproveRejectData.UpdateStiteMaterialValApproveReject(data);
    }
}
