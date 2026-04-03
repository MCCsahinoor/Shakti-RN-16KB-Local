import {
  ICCDistDiscountRepository,
  IDiscountSubmitParams,
  IGetCCDistDiscountDetailsParams,
} from '../../../domain/repositories/ICCDistDiscountRepository';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA, getHeaders} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {CCDistDiscountResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistDiscountResponse.entities';

interface ICCDistDiscountResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  UsedToken: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class CCDistDiscountRepository implements ICCDistDiscountRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async DiscountGetDetails(
    params: IGetCCDistDiscountDetailsParams,
  ): Promise<CCDistDiscountResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistDiscountResponse>(
      ALL_ENDPOINTS.DiscountGetDetails,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    // If no response or invalid user, return empty response
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistDiscountResponse([]);
    }

    // If no Ds array or empty, return empty response
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistDiscountResponse([]);
    }

    // Return the structured response
    return new CCDistDiscountResponse(res.data.Ds);
  }

  async DiscountSubmit(params: IDiscountSubmitParams): Promise<any> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<any>(
      ALL_ENDPOINTS.DiscountSubmit,
      formData,
      {
        headers: {'Content-Type': 'multipart/form-data'},
        ...getHeaders(),
      },
    );

    return {
      Msg: res?.data?.Msg?.en || '',
      ValidUserYN: res?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: res?.data?.NoOfRecord || 0,
    };
  }
}
