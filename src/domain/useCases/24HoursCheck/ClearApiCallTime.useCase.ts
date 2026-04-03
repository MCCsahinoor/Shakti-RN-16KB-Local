import { Hours24CheckRepository } from "../../../infrastructure/repositories/24HoursCheck/24HoursCheck.repositories";

export class ClearApiCallTimeUseCase {
    constructor(
        private readonly hours24CheckRepository: Hours24CheckRepository,
    ) {
        this.hours24CheckRepository = hours24CheckRepository;
    }

    async execute(): Promise<boolean> {
        return await this.hours24CheckRepository.clearApiCallTime();
    }
}
