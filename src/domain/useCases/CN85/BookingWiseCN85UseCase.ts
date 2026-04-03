import {
  ICN85Repository,
  IBookingWiseCN85Params,
} from '../../repositories/ICN85Repository';

interface CN85Result {
  result: any[];
  isValid: boolean;
}

export class BookingWiseCN85UseCase {
  constructor(private readonly cn85Repository: ICN85Repository) {}

  async execute(params: IBookingWiseCN85Params): Promise<CN85Result> {
    const result = await this.cn85Repository.getBookingWiseCN85Data(params);
    return result;
  }
}
