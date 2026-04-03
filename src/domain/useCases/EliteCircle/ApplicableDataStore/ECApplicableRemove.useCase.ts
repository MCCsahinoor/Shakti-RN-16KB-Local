import { IEliteCircleRepository } from '../../../repositories/IEliteCircleRepository';

export class ECApplicableRemoveUseCase {
    constructor(private readonly eliteCircleRepository: IEliteCircleRepository) { }

    execute() {
        return this.eliteCircleRepository.clearEliteCircleApplicable();
    }
} 