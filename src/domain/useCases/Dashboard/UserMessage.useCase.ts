import { IDashboardRepository, IUserMessageData } from "../../repositories/IDashboardRepository";

export class UserMessageUseCase {
    constructor(private readonly dashboardRepository: IDashboardRepository) { }

    async execute(): Promise<IUserMessageData> {
        return await this.dashboardRepository.GetMessage();
    }
} 