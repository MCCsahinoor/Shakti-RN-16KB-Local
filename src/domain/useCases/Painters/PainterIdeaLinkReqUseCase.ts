import { I_PainterIdeaLinkList_Request, I_PainterIdeaLinkList_Response, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class PainterIdeaLinkReqUseCase {
    constructor(private readonly painterIdeaLinkList: IPaintersRepository) { }

    async execute(data: I_PainterIdeaLinkList_Request): Promise<I_PainterIdeaLinkList_Response> {
        return await this.painterIdeaLinkList.getPainterIdeaLinkList(data);
    }
}