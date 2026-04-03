import { ValueTokenDenominationRepository } from "../../../infrastructure/repositories/ValueToken/ValueTokenDenominationRepository";

export class ValueTokenGetProdDtlsUseCase {
    private readonly ValueTokenDenominationRepository: ValueTokenDenominationRepository;

    constructor(ValueTokenDenominationRepository: ValueTokenDenominationRepository) {
        this.ValueTokenDenominationRepository = ValueTokenDenominationRepository;
    }

    async execute(reqData: any): Promise<any> {
        return this.ValueTokenDenominationRepository.ValueTokenGetProdDtls(reqData);
    }
}