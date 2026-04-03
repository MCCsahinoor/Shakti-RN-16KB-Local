import {ICCDistDiscountRepository} from '../../repositories/ICCDistDiscountRepository';
import {IDiscountSubmitParams} from '../../repositories/ICCDistDiscountRepository';

export class DiscountSubmitUseCase {
  constructor(private readonly repository: ICCDistDiscountRepository) {
    this.repository = repository;
  }

  async execute(params: IDiscountSubmitParams): Promise<any> {
    return this.repository.DiscountSubmit(params);
  }
}
