import { ShadeData } from "../../entities/ColorCatalogue/ShadeListData"

export interface I_Shade_Card_List_Request {
    depot_codes: [string | number],
    keyword: string,
}

export interface I_ShadeCard_res {
    shadeCardList: ShadeData[]
}

export interface IUtilityShadeCardRepository {
    getShadeCardList(data: I_Shade_Card_List_Request): Promise<I_ShadeCard_res>
}

