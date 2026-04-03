import {ICCDistDiscountRepository} from '../../repositories/ICCDistDiscountRepository';
import {IGetCCDistDiscountDetailsParams} from '../../repositories/ICCDistDiscountRepository';
import {CCDistDiscountResponse} from '../../entities/SakshamCCDistributor/CCDistDiscountResponse.entities';

export class DiscountGetDetailsUseCase {
  constructor(private readonly repository: ICCDistDiscountRepository) {
    this.repository = repository;
  }

  async execute(
    params: IGetCCDistDiscountDetailsParams,
  ): Promise<CCDistDiscountResponse> {
    return this.repository.DiscountGetDetails(params);
  }
}
