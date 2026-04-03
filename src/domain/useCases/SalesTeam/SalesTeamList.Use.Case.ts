


import { I_SalesTeamList_Request, ISalesTeamListRepository } from "../../repositories/ISalesTeamRepository";
import { I_SchemeList_Request, ISchemeListRepository } from "../../repositories/ISchemesRepository";

export class GetSalesTeamListUseCase {
    constructor(private readonly SalesTeamListData: ISalesTeamListRepository) { }
    async execute(salesdata: I_SalesTeamList_Request): Promise<any> {
        return await this.SalesTeamListData.getSalesTeamList(salesdata);
    }
}