import { IAccountStatusCredentials, IAccountStatusData, IDashboardRepository } from "../../repositories/IDashboardRepository";

export class AccountStatusUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IAccountStatusCredentials): Promise<IAccountStatusData> {
        return await this.dashboardRepository.GetAccountStatusDetails(credentials);
    }
} 