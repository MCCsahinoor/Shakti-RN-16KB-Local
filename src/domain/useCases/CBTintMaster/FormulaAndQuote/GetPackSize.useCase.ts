import { I_GetPackSize_Request, IFormulaAndQuoteRepositories } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";

export class GetPackSizeUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_GetPackSize_Request): Promise<any> {
        return await this.formulaAndQuoteRepository.getPackSize(data);
    }
} 