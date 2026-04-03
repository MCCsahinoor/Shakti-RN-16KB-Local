import { I_ShadeSearch_Request, I_ShadeSearch_Res, IFormulaAndQuoteRepositories } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";

export class ShadeSearchUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_ShadeSearch_Request): Promise<I_ShadeSearch_Res> {
        return await this.formulaAndQuoteRepository.getShadeSearch(data);
    }
} 