import { I_CheckAccess_Req, I_CheckAccess_Res, IFormulaAndQuoteRepositories } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";

export class GetAccessUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_CheckAccess_Req): Promise<I_CheckAccess_Res> {
        return await this.formulaAndQuoteRepository.CheckAccess(data);
    }
} 