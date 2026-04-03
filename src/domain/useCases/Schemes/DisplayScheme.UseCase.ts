import { I_Display_Scheme_List_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";
export class GetDisplaySchemeListUseCase {
    constructor(private readonly DisplaySchemeListData: ISchemeListRepository) { }
    async execute(displaySchemedata: I_Display_Scheme_List_Request): Promise<any> {
        return await this.DisplaySchemeListData.getDisplaySchemeList(displaySchemedata);
    }
}