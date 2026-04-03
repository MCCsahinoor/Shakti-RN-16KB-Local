import {IOrderEntryDiscountInsertUpdateParams} from '../../repositories/ISakshamDiscountRepository';
import {ISakshamDiscountRepository} from '../../repositories/ISakshamDiscountRepository';

export class OrderEntryDiscountInsertUpdateUseCase {
  constructor(
    private readonly sakshamDiscountRepository: ISakshamDiscountRepository,
  ) {
    this.sakshamDiscountRepository = sakshamDiscountRepository;
  }

  async execute(params: IOrderEntryDiscountInsertUpdateParams): Promise<any> {
    return this.sakshamDiscountRepository.orderEntryDiscountInsertUpdate(
      params,
    );
  }
}
