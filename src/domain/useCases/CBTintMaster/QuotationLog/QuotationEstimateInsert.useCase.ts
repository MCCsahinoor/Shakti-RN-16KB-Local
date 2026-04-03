import { IQuotationEstimateInsertReq, IQuotationEstimateInsertRes, IQuotationLogRepositories } from "../../../repositories/CBTintMaster/IQuotationLogRepository";

export class QuotationEstimateInsertUseCase {
    constructor(private readonly quotationLogRepository: IQuotationLogRepositories) { }

    async execute(data: IQuotationEstimateInsertReq): Promise<IQuotationEstimateInsertRes> {
        return await this.quotationLogRepository.quotationEstimateInsert(data);
    }
} 