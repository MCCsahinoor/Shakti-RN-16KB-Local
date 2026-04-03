import {ISakshamUnservicedOrderRepository} from '../../repositories/ISakshamUnservicedOrderRepository';
import {IInvoiceUpdateNoServiceParams} from '../../repositories/ISakshamUnservicedOrderRepository';

export class InvoiceUpdateNoServiceUseCase {
  constructor(private readonly repository: ISakshamUnservicedOrderRepository) {
    this.repository = repository;
  }

  async execute(params: IInvoiceUpdateNoServiceParams): Promise<any> {
    return this.repository.InvoiceUpdateNoService(params);
  }
}
