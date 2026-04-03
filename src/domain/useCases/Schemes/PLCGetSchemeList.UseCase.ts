
import { I_PLC_Get_Scheme_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class PLCGetSchemeListUseCase {
    constructor(private readonly PLCGetSchemeListData: ISchemeListRepository) { }
    async execute(pLCGetSchemeListData: I_PLC_Get_Scheme_List_Request): Promise<any> {
        return await this.PLCGetSchemeListData.PLCGetSchemeList(pLCGetSchemeListData);
    }
}