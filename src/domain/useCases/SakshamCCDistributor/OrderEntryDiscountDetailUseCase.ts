import {ISakshamDiscountRepository} from '../../repositories/ISakshamDiscountRepository';
import {IGetOrderEntryDiscountDetailParams} from '../../repositories/ISakshamDiscountRepository';

export class OrderEntryDiscountDetailUseCase {
  constructor(
    private readonly sakshamDiscountRepository: ISakshamDiscountRepository,
  ) {
    this.sakshamDiscountRepository = sakshamDiscountRepository;
  }

  async execute(params: IGetOrderEntryDiscountDetailParams): Promise<any> {
    return this.sakshamDiscountRepository.getOrderEntryDiscountDetail(params);
  }
}
