import {
  IGetStockPrdListParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class GetStockPrdListUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(params: IGetStockPrdListParams): Promise<any> {
    return this.sakshamCreateInvoiceRepository.GetStockPrdList(params);
  }
}
