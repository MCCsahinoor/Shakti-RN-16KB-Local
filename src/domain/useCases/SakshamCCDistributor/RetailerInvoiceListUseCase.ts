import {
  IGetStockReceiptListParams,
  ISakshamStockReceiptRepository,
} from '../../repositories/ISakshamStockReceiptRepository';
import {RetailerInvoiceListResponse} from '../../entities/SakshamCCDistributor/RetailerInvoiceListResponse.entities';

export class RetailerInvoiceListUseCase {
  constructor(
    private readonly sakshamStockReceiptRepository: ISakshamStockReceiptRepository,
  ) {
    this.sakshamStockReceiptRepository = sakshamStockReceiptRepository;
  }

  async execute(
    params: IGetStockReceiptListParams,
  ): Promise<RetailerInvoiceListResponse> {
    return await this.sakshamStockReceiptRepository.RetailerInvoiceList(params);
  }
}
