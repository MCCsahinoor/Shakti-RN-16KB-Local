import { I_PromotionalMessageDataResponse, I_reqData, IPromotionalMessage } from "../../repositories/IPromotionalMessage.repository";

export class PromotionalMessageUseCase {
    constructor(private readonly PromotionalMessage: IPromotionalMessage) { }
    async execute(data: I_reqData): Promise<I_PromotionalMessageDataResponse> {
        return await this.PromotionalMessage.GetMessageList(data);
    }
}