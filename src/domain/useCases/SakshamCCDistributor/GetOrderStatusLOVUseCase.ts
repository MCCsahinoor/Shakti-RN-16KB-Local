import {ICCDistOrderEntryRepository} from '../../repositories/ICCDistOrderEntryRepository';

export class GetOrderStatusLOVUseCase {
  constructor(
    private readonly orderEntryRepository: ICCDistOrderEntryRepository,
  ) {
    this.orderEntryRepository = orderEntryRepository;
  }

  async execute(): Promise<any> {
    return this.orderEntryRepository.GetOrderStatusLOV();
  }
}
