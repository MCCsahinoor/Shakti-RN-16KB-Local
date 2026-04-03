import {InvoiceUnservicedOrdersResponse} from '../../entities/SakshamCCDistributor/InvoiceUnservicedOrdersResponse.entities';
import {ISakshamUnservicedOrderRepository} from '../../repositories/ISakshamUnservicedOrderRepository';
import {IInvoiceUnservicedOrdersParams} from '../../repositories/ISakshamUnservicedOrderRepository';

export class InvoiceUnservicedOrdersUseCase {
  constructor(private readonly repository: ISakshamUnservicedOrderRepository) {
    this.repository = repository;
  }

  async execute(
    params: IInvoiceUnservicedOrdersParams,
  ): Promise<InvoiceUnservicedOrdersResponse> {
    return this.repository.InvoiceUnservicedOrders(params);
  }
}
