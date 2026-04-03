import { IDashboardRepository, IDealerLocationGetCredentials, IDealerLocationGetData } from "../../repositories/IDashboardRepository";

 
export class DealerLocationGetUseCase {
    private readonly dashboardRepository: IDashboardRepository;

    constructor(dashboardRepository: IDashboardRepository) { 
        this.dashboardRepository = dashboardRepository;
    }

    async execute(credentials: IDealerLocationGetCredentials): Promise<IDealerLocationGetData> {
        return await this.dashboardRepository.DealerLocationGet(credentials);
    }
} 