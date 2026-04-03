import { EliteCircleRepository } from "../../../infrastructure/repositories/EliteCircle/EliteCircle.repository"; 
import { IEliteCircleDetailsRequest } from "../../repositories/IEliteCircleRepository";

export class EliteCircleDetailsUseCase {
    constructor(private readonly eliteCircleRepository: EliteCircleRepository) { }

    async execute(params: IEliteCircleDetailsRequest): Promise<any> {
        return await this.eliteCircleRepository.EliteCircleDetails(params);
    }
} 