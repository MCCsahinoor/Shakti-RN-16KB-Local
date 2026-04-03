import {
  IDistConfigureInsertUpdateParams,
  IInvoiceConfigurationRepository,
} from '../../repositories/IInvoiceConfigurationRepository';

export class DistConfigureInsertUpdateUseCase {
  constructor(
    private readonly invoiceConfigurationRepository: IInvoiceConfigurationRepository,
  ) {
    this.invoiceConfigurationRepository = invoiceConfigurationRepository;
  }

  async execute(params: IDistConfigureInsertUpdateParams) {
    return await this.invoiceConfigurationRepository.DistConfigureInsertUpdate(
      params,
    );
  }
}
