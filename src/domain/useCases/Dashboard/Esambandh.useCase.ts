import { IEsambandhLoginTokenEntry } from '../../../infrastructure/repositories/Dashboard/Dashboard.interface';
import { IDashboardRepository, ISecondarySalesData } from '../../repositories/IDashboardRepository';

export class EsambandhUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(credentials: IEsambandhLoginTokenEntry): Promise<any> {
        return await this.dashboardRepository.getEsambandhLoginTokenEntry(credentials);
    }
} 