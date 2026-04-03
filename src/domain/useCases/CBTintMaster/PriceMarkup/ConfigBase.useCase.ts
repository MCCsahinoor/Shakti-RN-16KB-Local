import { I_GetConfigBase_Req, I_GetConfigBase_Res, I_InsertConfigDetails_Req, ICBTintConfigRepository } from "../../../repositories/CBTintMaster/ICBTintConfigRepository";

export class ConfigBaseUseCase {
    constructor(private readonly priceMarkupRepository: ICBTintConfigRepository) { }

    async execute(data: I_GetConfigBase_Req): Promise<I_GetConfigBase_Res> {
        return await this.priceMarkupRepository.GetConfigBase(data);
    }
} 