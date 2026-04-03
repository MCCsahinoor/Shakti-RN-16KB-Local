import {SakshamOrderListResponse} from '../../entities/SakshamCCDistributor/SakshamOrderListResponse.entities';
import {
  IGetSakshamOrderListParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class SakshamOrderListUseCase {
  constructor(
    private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository,
  ) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(
    params: IGetSakshamOrderListParams,
  ): Promise<SakshamOrderListResponse> {
    return await this.sakshamCreateInvoiceRepository.GetSakshamOrderList(
      params,
    );
  }
}
