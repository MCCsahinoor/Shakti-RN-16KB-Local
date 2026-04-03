import { IEliteCircleRepository } from '../../../repositories/IEliteCircleRepository';

export class ECApplicableSetUseCase {
    constructor(private readonly eliteCircleRepository: IEliteCircleRepository) { }

    execute(applicable: boolean) {
        return this.eliteCircleRepository.storeEliteCircleApplicable(applicable);
    }
} 