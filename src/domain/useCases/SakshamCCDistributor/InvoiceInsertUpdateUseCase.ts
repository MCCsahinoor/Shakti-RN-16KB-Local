import {
  ICCDistOrderEntryRepository,
  IInvoiceInsertUpdateParams,
} from '../../repositories/ICCDistOrderEntryRepository';

export class InvoiceInsertUpdateUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(params: IInvoiceInsertUpdateParams): Promise<any> {
    return this.orderEntryRepository.InvoiceInsertUpdate(params);
  }
}
