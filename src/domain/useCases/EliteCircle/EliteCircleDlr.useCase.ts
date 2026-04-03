import { EliteCircleRepository } from "../../../infrastructure/repositories/EliteCircle/EliteCircle.repository";
import { IGetEliteCircleDlrParams } from "../../repositories/IEliteCircleRepository";

export class EliteCircleDlrUseCase {
    constructor(private readonly eliteCircleRepository: EliteCircleRepository) { }

    async execute(params: IGetEliteCircleDlrParams): Promise<any> {
        return await this.eliteCircleRepository.GetEliteCircleDlr(params);
    }
} 