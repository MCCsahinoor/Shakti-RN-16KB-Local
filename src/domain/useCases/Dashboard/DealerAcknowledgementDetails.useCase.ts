import { IDashboardRepository, IDealerAcknowledgementDetailsCredentials, IDealerAcknowledgementDetailsData } from "../../repositories/IDashboardRepository";

export class DealerAcknowledgementDetailsUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(data: IDealerAcknowledgementDetailsCredentials): Promise<IDealerAcknowledgementDetailsData> {
        return await this.dashboardRepository.DealerAcknowledgementDetails(data);
    }
} 