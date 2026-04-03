import { I_Shade_Card_List_Request, I_ShadeCard_res, IUtilityShadeCardRepository } from "../../repositories/utility/IUtilityShadeCardRepository";


export class GetShadeCardListUseCase {
    constructor(private readonly shadeCardList: IUtilityShadeCardRepository) { }
    async execute(data: I_Shade_Card_List_Request): Promise<I_ShadeCard_res> {
        return await this.shadeCardList.getShadeCardList(data);
    }
} 