import { I_GetFormulaData_Request, I_GetFormulaData_Res, IFormulaAndQuoteRepositories } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";


export class GetFormulaDataUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_GetFormulaData_Request): Promise<I_GetFormulaData_Res> {
        return await this.formulaAndQuoteRepository.GetFormulaData(data);
    }
} 