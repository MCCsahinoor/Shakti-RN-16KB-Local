import { IDashboardRepository, IRetailerListCredentials, IRetailerListDataAll } from "../../repositories/IDashboardRepository";

export class RetailerListUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IRetailerListCredentials): Promise<IRetailerListDataAll> {
        return await this.dashboardRepository.GetRetailerList(credentials);
    }
} 