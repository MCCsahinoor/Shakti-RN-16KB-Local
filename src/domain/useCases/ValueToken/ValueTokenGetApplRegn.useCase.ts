import { ValueTokenDenominationRepository } from "../../../infrastructure/repositories/ValueToken/ValueTokenDenominationRepository";
import { IValueTokenDenominationResponse } from "../../repositories/ValueToken/IValueTokenDenominationRepository";

export class ValueTokenGetApplRegnUseCase {
    private readonly ValueTokenDenominationRepository: ValueTokenDenominationRepository;

    constructor(ValueTokenDenominationRepository: ValueTokenDenominationRepository) {
        this.ValueTokenDenominationRepository = ValueTokenDenominationRepository;
    }

    async execute(): Promise<IValueTokenDenominationResponse> {
        return this.ValueTokenDenominationRepository.ValueTokenGetApplRegn();
    }
}