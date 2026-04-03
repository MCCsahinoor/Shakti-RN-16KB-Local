import { I_XP_Tools_List_res, IUtilityXpToolsRepositories } from "../../repositories/utility/IUtilityXpToolsRepositories";
export class GetXpToolsListUseCase {
    constructor(private readonly xpToolsList: IUtilityXpToolsRepositories) { }
    async execute(): Promise<I_XP_Tools_List_res> {
        return await this.xpToolsList.getXPToolsList();
    }
}

