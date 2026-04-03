import {ISakshamCreateInvoiceRepository} from '../../repositories/ISakshamCreateInvoiceRepository';
import {IGetDistributorParams} from '../../repositories/ISakshamCreateInvoiceRepository';
import {DistributorListResponse} from '../../entities/SakshamCCDistributor/DistributorListResponse.entities';

export class GetDistributorUseCase {
  constructor(private readonly repository: ISakshamCreateInvoiceRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetDistributorParams,
  ): Promise<DistributorListResponse> {
    return this.repository.GetDistributor(params);
  }
}
