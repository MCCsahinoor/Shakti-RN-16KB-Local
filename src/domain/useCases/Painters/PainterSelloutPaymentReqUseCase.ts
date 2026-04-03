import { I_PainterSellout_Gift_Request, I_PainterSellout_Payment_Response, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class PainterSelloutPaymentReqUseCase {
    constructor(private readonly painterSelloutPayment: IPaintersRepository) { }

    async execute(data: I_PainterSellout_Gift_Request): Promise<I_PainterSellout_Payment_Response> {
        return await this.painterSelloutPayment.getPainterSelloutPayment(data);
    }
}