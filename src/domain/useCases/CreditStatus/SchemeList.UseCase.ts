import { I_Scheme_List_Request, ICreditStatusRepository } from "../../repositories/ICreditStatusRepository";

export class GetSchemeListUseCase {
    constructor(private readonly SchemeListData: ICreditStatusRepository) { }
    async execute(schemeListdata: I_Scheme_List_Request): Promise<any> {
        return await this.SchemeListData.getSchemeList(schemeListdata);
    }
}