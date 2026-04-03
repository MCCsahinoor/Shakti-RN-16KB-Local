import { I_SubmitFlexMonitoringFlexConfirmation_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class SubmitFlexMonitoringFlexConfirmationUseCase {
    constructor(private readonly submitFlexMonitoringFlexConfirmationRepository: ISchemeListRepository) { }

    async execute(data: I_SubmitFlexMonitoringFlexConfirmation_Request): Promise<any> {
        return await this.submitFlexMonitoringFlexConfirmationRepository.SubmitFlexMonitoringFlexConfirmation(data);
    }
}
