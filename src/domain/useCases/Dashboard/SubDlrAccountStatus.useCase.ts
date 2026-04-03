import { IAccountStatusCredentials, IDashboardRepository } from "../../repositories/IDashboardRepository";

export class SubDlrAccountStatusUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IAccountStatusCredentials): Promise<any> {
        return await this.dashboardRepository.GetSubDlrAccountStatus(credentials);
    }
} 