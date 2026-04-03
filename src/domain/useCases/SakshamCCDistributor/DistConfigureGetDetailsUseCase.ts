import {
  IDistConfigureGetDetailsParams,
  IInvoiceConfigurationRepository,
} from '../../repositories/IInvoiceConfigurationRepository';

export class DistConfigureGetDetailsUseCase {
  constructor(
    private readonly invoiceConfigurationRepository: IInvoiceConfigurationRepository,
  ) {
    this.invoiceConfigurationRepository = invoiceConfigurationRepository;
  }

  async execute(params: IDistConfigureGetDetailsParams) {
    return await this.invoiceConfigurationRepository.DistConfigureGetDetails(
      params,
    );
  }
}
