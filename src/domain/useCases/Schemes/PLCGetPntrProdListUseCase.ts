
import { I_PLC_Get_Pntr_Prod_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class PLCGetPntrProdListUseCase {
    constructor(private readonly PLCGetPntrProdListData: ISchemeListRepository) { }
    async execute(pLCGetPntrProdListData: I_PLC_Get_Pntr_Prod_List_Request): Promise<any> {
        return await this.PLCGetPntrProdListData.PLCGetPntrProdList(pLCGetPntrProdListData);
    }
}