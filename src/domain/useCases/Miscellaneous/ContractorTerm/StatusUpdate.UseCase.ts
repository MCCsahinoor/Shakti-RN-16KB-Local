import { IMiscellaneousRepository, I_Status_Update_Request, I_Status_Update_Response } from "../../../repositories/IMiscellaneousRepository";

export class StatusUpdateUseCase {
    constructor(private readonly StatusUpdateRepository: IMiscellaneousRepository) { }

    async execute(data: I_Status_Update_Request): Promise<I_Status_Update_Response> {
        return await this.StatusUpdateRepository.StatusUpdate(data);
    }
}
