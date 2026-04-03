import {
  IOrderConfirmationParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class OrderConfirmationSakshamUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(params: IOrderConfirmationParams): Promise<any> {
    return this.sakshamCreateInvoiceRepository.OrderConfirmationSaksham(params);
  }
}
