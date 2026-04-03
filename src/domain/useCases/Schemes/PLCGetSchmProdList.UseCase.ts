
import { I_PLC_Get_Schm_Prod_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class PLCGetSchmProdListUseCase {
    constructor(private readonly PLCGetSchmProdListData: ISchemeListRepository) { }
    async execute(pLCGetSchmProdListData: I_PLC_Get_Schm_Prod_List_Request): Promise<any> {
        return await this.PLCGetSchmProdListData.PLCGetSchmProdList(pLCGetSchmProdListData);
    }
}