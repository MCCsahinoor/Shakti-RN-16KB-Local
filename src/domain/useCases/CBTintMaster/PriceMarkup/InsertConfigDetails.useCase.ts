import { I_GetConfigDetails_Req, I_GetConfigDetails_Res, I_InsertConfigDetails_Req, I_InsertConfigDetails_Res, ICBTintConfigRepository } from "../../../repositories/CBTintMaster/ICBTintConfigRepository";

export class InsertConfigDetailsUseCase {
    constructor(private readonly priceMarkupRepository: ICBTintConfigRepository) { }

    async execute(data: I_InsertConfigDetails_Req): Promise<I_InsertConfigDetails_Res> {
        return await this.priceMarkupRepository.InsertConfigDetails(data);
    }
} 