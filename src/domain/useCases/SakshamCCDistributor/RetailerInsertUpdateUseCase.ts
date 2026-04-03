import {
  IRetailerInsertUpdateParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class RetailerInsertUpdateUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(params: IRetailerInsertUpdateParams): Promise<any> {
    return this.sakshamCreateInvoiceRepository.RetailerInsertUpdate(params);
  }
}
