import { I_Insert_Update_Display_Scheme_Image_Response, I_PLC_Submit_Pntr_Prod_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class PLCSubmitPntrProdUseCase {
    constructor(private readonly pLCSubmitPntrProdRepository: ISchemeListRepository) { }

    async execute(data: I_PLC_Submit_Pntr_Prod_Request): Promise<I_Insert_Update_Display_Scheme_Image_Response> {
        return await this.pLCSubmitPntrProdRepository.PLCSubmitPntrProd(data);
    }
}
