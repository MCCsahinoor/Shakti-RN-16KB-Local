import { IPainterDetailsReq } from "../../../infrastructure/repositories/Painters/Painter.interface";
import { PaintersRepository } from "../../../infrastructure/repositories/Painters/painters.repositories";
import { IPainterDetailsResponse } from "../../repositories/IPaintersRepository";

export class PainterUseCase {
    constructor(private readonly Painter: PaintersRepository) { }

    async execute(credentials: IPainterDetailsReq): Promise<IPainterDetailsResponse> {
        return await this.Painter.getPainterDetails(credentials);
    }
} 