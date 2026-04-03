import {
  IInvoiceSearchSKUParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';
import {InvoiceSearchSKUResponse} from '../../entities/SakshamCCDistributor/InvoiceSearchSKUResponse.entities';

export class InvoiceSearchSKUUseCase {
  private readonly repository: ISakshamCreateInvoiceRepository;

  constructor(repository: ISakshamCreateInvoiceRepository) {
    this.repository = repository;
  }

  async execute(
    params: IInvoiceSearchSKUParams,
  ): Promise<InvoiceSearchSKUResponse> {
    return this.repository.InvoiceSearchSKU(params);
  }
}
