import { I_GetConfigDetails_Req, I_GetConfigDetails_Res, ICBTintConfigRepository } from "../../../repositories/CBTintMaster/ICBTintConfigRepository";

export class PriceMarkupUseCase {
    constructor(private readonly priceMarkupRepository: ICBTintConfigRepository) { }

    async execute(data: I_GetConfigDetails_Req): Promise<I_GetConfigDetails_Res> {
        return await this.priceMarkupRepository.GetConfigDetails(data);
    }
} 