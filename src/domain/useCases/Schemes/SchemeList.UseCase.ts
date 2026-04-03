
import { I_SchemeList_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class GetSchemeListUseCase {
    constructor(private readonly SchemeListData: ISchemeListRepository) { }
    async execute(schemedata: I_SchemeList_Request): Promise<any> {
        return await this.SchemeListData.getSchemeList(schemedata);
    }
}