import { I_reqDataVideoViewLog, I_VideoViewLogInsert, IPromotionalMessage } from "../../repositories/IPromotionalMessage.repository";

export class VideoViewLogInsertUseCase {
    constructor(private readonly PromotionalMessage: IPromotionalMessage) { }
    async execute(data: I_reqDataVideoViewLog): Promise<I_VideoViewLogInsert> {
        return await this.PromotionalMessage.VideoViewLogInsert(data);
    }
}