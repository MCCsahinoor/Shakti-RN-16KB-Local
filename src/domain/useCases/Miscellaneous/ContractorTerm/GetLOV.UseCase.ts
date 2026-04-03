import { IMiscellaneousRepository } from "../../../repositories/IMiscellaneousRepository";

export class GetLOVUseCase {
    constructor(private readonly LovData: IMiscellaneousRepository) { }
    async execute(): Promise<any> {
        return await this.LovData.GetLOV();
    }
}