import {
  IGetStockReceiptDetailParams,
  ISakshamStockReceiptRepository,
} from '../../repositories/ISakshamStockReceiptRepository';
import {RetailerInvoiceGetDetailResponse} from '../../entities/SakshamCCDistributor/RetailerInvoiceGetDetailResponse.entities';

export class RetailerInvoiceGetDetailUseCase {
  constructor(
    private readonly sakshamStockReceiptRepository: ISakshamStockReceiptRepository,
  ) {
    this.sakshamStockReceiptRepository = sakshamStockReceiptRepository;
  }

  async execute(
    params: IGetStockReceiptDetailParams,
  ): Promise<RetailerInvoiceGetDetailResponse> {
    return await this.sakshamStockReceiptRepository.RetailerInvoiceGetDetail(
      params,
    );
  }
}
