import {IInvoiceGetListParams} from '../../repositories/ISakshamCreateInvoiceRepository';
import {ISakshamCreateInvoiceRepository} from '../../repositories/ISakshamCreateInvoiceRepository';
import {InvoiceListResponse} from '../../entities/SakshamCCDistributor/InvoiceListResponse.entities';

export class InvoiceGetListUseCase {
  constructor(private readonly repository: ISakshamCreateInvoiceRepository) {
    this.repository = repository;
  }

  async execute(params: IInvoiceGetListParams): Promise<InvoiceListResponse> {
    return this.repository.InvoiceGetList(params);
  }
}
