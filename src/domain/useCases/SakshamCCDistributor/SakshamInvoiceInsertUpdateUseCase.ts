import {ISakshamUnservicedOrderRepository} from '../../repositories/ISakshamUnservicedOrderRepository';
import {ISakshamInvoiceInsertUpdateParams} from '../../repositories/ISakshamUnservicedOrderRepository';

export class SakshamInvoiceInsertUpdateUseCase {
  constructor(private readonly repository: ISakshamUnservicedOrderRepository) {
    this.repository = repository;
  }

  async execute(params: ISakshamInvoiceInsertUpdateParams): Promise<any> {
    return this.repository.SakshamInvoiceInsertUpdate(params);
  }
}
