import { IDashboardRepository, IDealerLocationSetCredentials, IDealerLocationSetData } from "../../repositories/IDashboardRepository";

export class DealerLocationSetUseCase {
    private readonly dashboardRepository: IDashboardRepository;

    constructor(dashboardRepository: IDashboardRepository) { 
        this.dashboardRepository = dashboardRepository;
    }

    async execute(credentials: IDealerLocationSetCredentials): Promise<IDealerLocationSetData> {
        return await this.dashboardRepository.DealerLocationSet(credentials);
    }
} 