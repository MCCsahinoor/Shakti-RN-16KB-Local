import { IOutStandingCredentials, IOutStandingRepository, IOutStandingSlabWiseListResponse } from "../../repositories/IOutStandingRepository";

export class OutstandingUseCase {
    constructor(private readonly outstandingRepository: IOutStandingRepository) { }

    async execute(credentials: IOutStandingCredentials): Promise<IOutStandingSlabWiseListResponse> {
        return await this.outstandingRepository.OutStandingSlabWiseList(credentials);
    }
} 