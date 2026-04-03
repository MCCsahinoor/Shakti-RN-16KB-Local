import { I_PainterColorAppDetails_Request, I_PainterColorAppDetails_Response, IPaintersRepository } from "../../repositories/IPaintersRepository";

export class PainterColorAppReqUseCase {
    constructor(private readonly painterColorAppDetails: IPaintersRepository) { }

    async execute(data: I_PainterColorAppDetails_Request): Promise<I_PainterColorAppDetails_Response> {
        return await this.painterColorAppDetails.getPainterColorAppDetails(data);
    }
}