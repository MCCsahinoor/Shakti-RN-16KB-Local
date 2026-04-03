import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {
  ICCDistCreateDespatchRepository,
  IDespatchGetListParams,
} from '../../../domain/repositories/ICCDistCreateDespatchRepository';
import {CCDistDespatchResponse} from '../../../domain/entities/SakshamCCDistributor/CCDistDespatchResponse.entities';

interface ICCDistDespatchResponse {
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

export class CCDistCreateDespatchRepository
  implements ICCDistCreateDespatchRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async DespatchGetList(
    params: IDespatchGetListParams,
  ): Promise<CCDistDespatchResponse> {
    const formData = params ? CREATE_FORMDATA(params) : null;
    const res = await this.privateHttp.post<ICCDistDespatchResponse>(
      ALL_ENDPOINTS.DespatchGetList,
      formData,
      {headers: {'Content-Type': 'multipart/form-data'}},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new CCDistDespatchResponse([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new CCDistDespatchResponse([]);
    }

    return new CCDistDespatchResponse(res.data.Ds);
  }
}
