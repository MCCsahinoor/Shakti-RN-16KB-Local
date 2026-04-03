import { I_PainterSellout_Gift_Request, I_PainterSellOut_Gift_Response, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class PainterSellOutGiftReqUseCase {
    constructor(private readonly painterSellOutGiftList: IPaintersRepository) { }

    async execute(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellOut_Gift_Response> {
        return await this.painterSellOutGiftList.getPainterSelloutGiftList(data);
    }
}