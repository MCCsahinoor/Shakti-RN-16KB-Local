import { IDashboardRepository, IEsambandhAcknowledgementUpdateCredentials, IEsambandhAcknowledgementUpdateResponse } from "../../repositories/IDashboardRepository";


export class EsambandhAcknowledgementUpdateUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(data: IEsambandhAcknowledgementUpdateCredentials): Promise<IEsambandhAcknowledgementUpdateResponse> {
        return await this.dashboardRepository.EsambandhAcknowledgementUpdate(data);
    }
} 