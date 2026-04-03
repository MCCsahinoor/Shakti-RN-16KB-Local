import { IQuotationLogFinalResponse, IQuotationLogRepositories, IQuotationLogReq } from "../../../repositories/CBTintMaster/IQuotationLogRepository";

export class QuotationLogUseCase {
    constructor(private readonly quotationLogRepository: IQuotationLogRepositories) { }

    async execute(data: IQuotationLogReq): Promise<IQuotationLogFinalResponse> {
        return await this.quotationLogRepository.getQuotationLog(data);
    }
} 