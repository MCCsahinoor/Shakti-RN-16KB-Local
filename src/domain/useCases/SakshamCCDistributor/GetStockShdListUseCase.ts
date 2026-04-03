import {
  IGetStockShdListParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class GetStockShdListUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(params: IGetStockShdListParams): Promise<any> {
    return this.sakshamCreateInvoiceRepository.GetStockShdList(params);
  }
}
