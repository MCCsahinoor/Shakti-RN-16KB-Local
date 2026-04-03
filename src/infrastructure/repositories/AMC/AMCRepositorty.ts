import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  IAMCRepository,
  IBookingWiseAMCListParams,
  IUpdateDealerAMCConfirmationParams,
} from '../../../domain/repositories/IAMCRepository';
import {
  FinYearList,
  FinYearListResponse,
} from '../../../domain/entities/AMC/FinYearList';
import {
  BookingWiseAMCList,
  BookingWiseAMCListResponse,
} from '../../../domain/entities/AMC/BookingWiseAMCList';
import {getHeaders} from '../../services/network/network';
export class AMCRepository implements IAMCRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async getFinYear(): Promise<any> {
    const response = await this.privateHttp.get(ALL_ENDPOINTS.GetFinYear);
    return response?.data
      ? FinYearList.processResponse(response.data as FinYearListResponse)
      : {result: [], isValid: false};
  }

  async getBookingWiseAMCList(params: IBookingWiseAMCListParams): Promise<any> {
    const response = await this.privateHttp.get(
      ALL_ENDPOINTS.GetBookingWiseAMCList,
      {params},
    );
    return response?.data
      ? BookingWiseAMCList.processResponse(
          response.data as BookingWiseAMCListResponse,
        )
      : {result: [], isValid: false};
  }

  async UpdateDealerAMCConfirmation(
    params: IUpdateDealerAMCConfirmationParams,
  ): Promise<any> {
    const response = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.UpdateDealerAMCConfirmation,
      {params, ...getHeaders()},
    );
    return {
      Msg: response?.data?.Msg?.en,
      ValidUserYN: response?.data?.UserValid?.ValidUserYN,
      NoOfRecord: response?.data?.NoOfRecord,
    };
  }
}
