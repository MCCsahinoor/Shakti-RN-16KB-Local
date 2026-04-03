import {
  IGetInvoiceDetailsParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';
import {InvoiceDetailsResponse} from '../../entities/SakshamCCDistributor/InvoiceDetailsResponse.entities';

export class GetInvoiceDetailsUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(
    params: IGetInvoiceDetailsParams,
  ): Promise<InvoiceDetailsResponse> {
    return this.sakshamCreateInvoiceRepository.GetInvoiceDetails(params);
  }
}
