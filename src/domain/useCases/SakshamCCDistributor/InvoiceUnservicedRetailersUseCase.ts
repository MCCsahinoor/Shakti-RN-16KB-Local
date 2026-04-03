import {ISakshamUnservicedOrderRepository} from '../../repositories/ISakshamUnservicedOrderRepository';
import {IInvoiceUnservicedRetailersParams} from '../../repositories/ISakshamUnservicedOrderRepository';
import {InvoiceUnservicedRetailerListResponse} from '../../entities/SakshamCCDistributor/InvoiceUnservicedRetailerListResponse.entities';

export class InvoiceUnservicedRetailersUseCase {
  constructor(private readonly repository: ISakshamUnservicedOrderRepository) {
    this.repository = repository;
  }

  async execute(
    params: IInvoiceUnservicedRetailersParams,
  ): Promise<InvoiceUnservicedRetailerListResponse> {
    return this.repository.InvoiceUnservicedRetailers(params);
  }
}
