import {
  IValueTokenCNRepository,
  IValueTokenCNParams,
  ICNDetailsParams,
  IPendingCNListVr1Params,
} from '../../../domain/repositories/IValueTokenCNRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CNListVr1Response} from '../../../domain/entities/ValueToken/CNListVr1Response.entities';
import {CNDetailsResponse} from '../../../domain/entities/ValueToken/CNDetailsResponse.entities';
import {PendingCNListVr1Response} from '../../../domain/entities/ValueToken/PendingCNListVr1Response.entities';

interface IValueTokenCNCNResponse {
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

export class ValueTokenCNRepository implements IValueTokenCNRepository {
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async CNListVr1(params: IValueTokenCNParams): Promise<CNListVr1Response> {
    const res = await this.privateHttp.get<IValueTokenCNCNResponse>(
      ALL_ENDPOINTS.ValueTokenCNListVr1,
      {params},
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CNListVr1Response([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CNListVr1Response([]);
    }
    return new CNListVr1Response(res.data.Ds);
  }

  async CNDetails(params: ICNDetailsParams): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.ValueTokenCNDetails,
      {
        params,
      },
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CNDetailsResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CNDetailsResponse([]);
    }
    return new CNDetailsResponse(res.data.Ds);
  }

  async PendingCNListVr1(
    params: IPendingCNListVr1Params,
  ): Promise<PendingCNListVr1Response> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.ValueTokenPendingCNListVr1,
      {
        params,
      },
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new PendingCNListVr1Response([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new PendingCNListVr1Response([]);
    }
    return new PendingCNListVr1Response(res.data.Ds);
  }
}
