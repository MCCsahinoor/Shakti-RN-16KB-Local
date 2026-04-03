import {AMCRepository} from '../../../infrastructure/repositories/AMC/AMCRepositorty';
import {IBookingWiseAMCListParams} from '../../repositories/IAMCRepository';
export class BookingWiseAMCUseCase {
  constructor(private readonly amcRepository: AMCRepository) {}

  async execute(params: IBookingWiseAMCListParams): Promise<any> {
    return this.amcRepository.getBookingWiseAMCList(params);
  }
}
