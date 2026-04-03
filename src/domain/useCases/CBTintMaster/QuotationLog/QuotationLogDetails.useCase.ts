import { IQuotationLogDetailsFinalResponse, IQuotationLogDetailsReq, IQuotationLogFinalResponse, IQuotationLogRepositories, IQuotationLogReq } from "../../../repositories/CBTintMaster/IQuotationLogRepository";

export class QuotationLogDetailsUseCase {
    constructor(private readonly quotationLogRepository: IQuotationLogRepositories) { }

    async execute(data: IQuotationLogDetailsReq): Promise<IQuotationLogDetailsFinalResponse> {
        return await this.quotationLogRepository.getQuotationLogDetails(data);
    }
} 