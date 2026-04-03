import { I_GetShadecard_Vr1_Request, IFormulaAndQuoteRepositories, IQuotationLogDetailsFinalResponse } from "../../../repositories/CBTintMaster/IFormulaAndQuoteRepositories";

export class ShadecardUseCase {
    constructor(private readonly formulaAndQuoteRepository: IFormulaAndQuoteRepositories) { }

    async execute(data: I_GetShadecard_Vr1_Request): Promise<IQuotationLogDetailsFinalResponse> {
        return await this.formulaAndQuoteRepository.getShadecard(data);
    }
} 