import {OrderEntryInvoiceValidateResponse} from '../../entities/SakshamCCDistributor/OrderEntryInvoiceValidateResponse.entities';
import {ISakshamUnservicedOrderRepository} from '../../repositories/ISakshamUnservicedOrderRepository';
import {IOrderEntryInvoiceValidateParams} from '../../repositories/ISakshamUnservicedOrderRepository';

export class OrderEntryInvoiceValidateUseCase {
  constructor(private readonly repository: ISakshamUnservicedOrderRepository) {
    this.repository = repository;
  }

  async execute(
    params: IOrderEntryInvoiceValidateParams,
  ): Promise<OrderEntryInvoiceValidateResponse> {
    return this.repository.OrderEntryInvoiceValidate(params);
  }
}
