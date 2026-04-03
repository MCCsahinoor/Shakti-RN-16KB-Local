import {
  ISakshamDiscountRepository,
  IGetOrderEntryDiscountValidateParams,
} from '../../repositories/ISakshamDiscountRepository';

export class OrderEntryDiscountValidateUseCase {
  constructor(
    private readonly sakshamDiscountRepository: ISakshamDiscountRepository,
  ) {
    this.sakshamDiscountRepository = sakshamDiscountRepository;
  }

  async execute(params: IGetOrderEntryDiscountValidateParams): Promise<any> {
    return this.sakshamDiscountRepository.getOrderEntryDiscountValidate(params);
  }
}
