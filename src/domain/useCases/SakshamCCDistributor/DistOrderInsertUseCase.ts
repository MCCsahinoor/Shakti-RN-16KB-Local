import {
  IDistOrderInsertParams,
  ISakshamCreateInvoiceRepository,
} from '../../repositories/ISakshamCreateInvoiceRepository';

export class DistOrderInsertUseCase {
  private readonly sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository;

  constructor(sakshamCreateInvoiceRepository: ISakshamCreateInvoiceRepository) {
    this.sakshamCreateInvoiceRepository = sakshamCreateInvoiceRepository;
  }

  async execute(params: IDistOrderInsertParams): Promise<any> {
    return this.sakshamCreateInvoiceRepository.DistOrderInsert(params);
  }
}
