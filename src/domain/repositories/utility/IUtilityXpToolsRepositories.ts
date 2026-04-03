
import { XpToolsData } from "../../entities/XpTools/XpToolsData"


export interface I_XP_Tools_List_res {
    XpToolsList: XpToolsData[]
}

export interface IUtilityXpToolsRepositories {
    getXPToolsList(): Promise<I_XP_Tools_List_res>
}


