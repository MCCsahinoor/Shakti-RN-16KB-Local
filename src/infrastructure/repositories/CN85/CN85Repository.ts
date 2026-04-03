import {
  ICN85Repository,
  IDistributorCN85Params,
  IBookingWiseCN85Params,
} from '../../../domain/repositories/ICN85Repository';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  CN85Response,
  CN85Result,
  DistributorCN85Details,
} from '../../../domain/entities/CN85/DistributorCN85Details';
import {
  BookingWiseCN85Response,
  BookingWiseCN85Result,
  BookingWiseCN85Details,
} from '../../../domain/entities/CN85/BookingWiseCN85Details';

export class CN85Repository implements ICN85Repository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async getDistributorCN85Data(
    params: IDistributorCN85Params,
  ): Promise<CN85Result> {
    const response = await this.privateHttp.get<CN85Response>(
      ALL_ENDPOINTS.GetDistributorCN85Data,
      {params},
    );

    return response?.data
      ? DistributorCN85Details.processResponse(response.data)
      : {result: [], isValid: false};
  }

  async getBookingWiseCN85Data(
    params: IBookingWiseCN85Params,
  ): Promise<BookingWiseCN85Result> {
    const response = await this.privateHttp.get<BookingWiseCN85Response>(
      ALL_ENDPOINTS.GetBookingWiseCN85Data,
      {params},
    );

    return response?.data
      ? BookingWiseCN85Details.processResponse(response.data)
      : {result: [], isValid: false};
  }
}
