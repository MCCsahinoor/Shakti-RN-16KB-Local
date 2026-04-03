import { I_GetProductList_Request, I_GetProductList_Res, IFormulaAndQuoteRepositories } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";

export class GetProductUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_GetProductList_Request): Promise<I_GetProductList_Res> {
        return await this.formulaAndQuoteRepository.getProductList(data);
    }
} 