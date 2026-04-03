
import { I_PLC_Get_Painter_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class PLCGetPainterListUseCase {
    constructor(private readonly PLCGetPainterListData: ISchemeListRepository) { }
    async execute(pLCGetPainterListData: I_PLC_Get_Painter_List_Request): Promise<any> {
        return await this.PLCGetPainterListData.PLCGetPainterList(pLCGetPainterListData);
    }
}