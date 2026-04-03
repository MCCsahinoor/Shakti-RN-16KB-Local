import { IDashboardOrderThroughAppData, IDashboardRepository, IOrderThroughAppDetails } from "../../repositories/IDashboardRepository";
import { IOutStandingCredentials, IOutStandingRepository, IOutStandingSlabWiseListResponse } from "../../repositories/IOutStandingRepository";

export class OrderProgressUseCase {
    constructor(private readonly orderProgressRepository: IDashboardRepository) { }

    async execute(credentials: IDashboardOrderThroughAppData): Promise<IOrderThroughAppDetails> {
        return await this.orderProgressRepository.GetOrderThroughAppDetails(credentials);
    }
} 