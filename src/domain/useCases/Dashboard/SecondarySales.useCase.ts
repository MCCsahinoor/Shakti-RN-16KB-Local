import { IDashboardRepository, ISecondarySalesData } from '../../repositories/IDashboardRepository';

export class SecondarySalesUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(): Promise<ISecondarySalesData> {
        return await this.dashboardRepository.GetSecondarySalesData();
    }
} 