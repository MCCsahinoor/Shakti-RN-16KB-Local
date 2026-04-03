import {
  IGetStockReceiptMRUpdateParams,
  ISakshamStockReceiptRepository,
} from '../../repositories/ISakshamStockReceiptRepository';

export class RetailerInvoiceMRUpdateUseCase {
  constructor(
    private readonly sakshamStockReceiptRepository: ISakshamStockReceiptRepository,
  ) {
    this.sakshamStockReceiptRepository = sakshamStockReceiptRepository;
  }

  async execute(params: IGetStockReceiptMRUpdateParams): Promise<any> {
    return await this.sakshamStockReceiptRepository.RetailerInvoiceMRUpdate(
      params,
    );
  }
}
