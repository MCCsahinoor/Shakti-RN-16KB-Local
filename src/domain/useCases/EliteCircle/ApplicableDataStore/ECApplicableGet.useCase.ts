import { IEliteCircleRepository } from '../../../repositories/IEliteCircleRepository';

export class ECApplicableGetUseCase {
    constructor(private readonly eliteCircleRepository: IEliteCircleRepository) { }

    execute() {
        return this.eliteCircleRepository.getEliteCircleApplicable();
    }
} 