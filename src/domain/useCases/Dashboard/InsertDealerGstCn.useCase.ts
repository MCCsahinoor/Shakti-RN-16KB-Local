import { IDashboardRepository, IInsertDealerGstCnCredentials, IInsertDealerGstCnDataResponse } from "../../repositories/IDashboardRepository";


export class InsertDealerGstCnUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IInsertDealerGstCnCredentials): Promise<IInsertDealerGstCnDataResponse> {
        return await this.dashboardRepository.InsertDealerGstCn(credentials);
    }
} 