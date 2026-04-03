import { ShadeCardData } from "../../../domain/entities/ShadeCards/ShadeCardListData";
import { I_Shade_Card_List_Request, I_ShadeCard_res, IUtilityShadeCardRepository } from "../../../domain/repositories/utility/IUtilityShadeCardRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { EsamandhPrivateHttp } from "../../adopter/http/EsamandhPrivateHttp";
import { I_ShadeCardList } from "./UtilityResponseInterface";

export class ShadeCardListRepository implements IUtilityShadeCardRepository {
    private readonly privateHttp: EsamandhPrivateHttp;
    constructor() {
        this.privateHttp = new EsamandhPrivateHttp();
    }

    async getShadeCardList(data: I_Shade_Card_List_Request): Promise<I_ShadeCard_res> {
        const mainData = JSON.stringify(data)
        const res = await this.privateHttp.get<any>(ALL_ENDPOINTS.GetShadeCardList, { params: { dto: mainData } });
        //console.log("res....", res.data.data);
        return {
            shadeCardList: res.data && res.data.data ? res.data.data.map((item: any) => {
                return new ShadeCardData(item);
            }) : [],
        };
    }
}

