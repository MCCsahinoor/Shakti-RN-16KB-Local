import {
  IDistConfigureGetDetailsParams,
  IDistConfigureInsertUpdateParams,
  IInvoiceConfigurationRepository,
} from '../../../domain/repositories/IInvoiceConfigurationRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {InvoiceConfigurationResponse} from '../../../domain/entities/SakshamCCDistributor/InvoiceConfigurationResponse.entities';
import {getHeaders} from '../../services/network/network';

interface IInvoiceConfigurationResponse {
  Msg?: {en: string};
  NoOfRecord?: number;
  UserValid?: {ValidUserYN: string};
  Ds?: any[];
}

export class InvoiceConfigurationRepository
  implements IInvoiceConfigurationRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP({allowHeaders: true});
  }

  async DistConfigureInsertUpdate(params: IDistConfigureInsertUpdateParams) {
    const response = await this.privateHttp.post<IInvoiceConfigurationResponse>(
      ALL_ENDPOINTS.DistConfigureInsertUpdate,
      params,
      {
        headers: {
          ...getHeaders(),
        },
      },
    );
    return {
      Msg: response?.data?.Msg?.en || '',
      ValidUserYN: response?.data?.UserValid?.ValidUserYN || '',
      NoOfRecord: response?.data?.NoOfRecord || 0,
    };
  }

  async DistConfigureGetDetails(
    params: IDistConfigureGetDetailsParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<IInvoiceConfigurationResponse>(
      ALL_ENDPOINTS.DistConfigureGetDetails,
      {params},
    );
    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new InvoiceConfigurationResponse([]);
    }
    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new InvoiceConfigurationResponse([]);
    }

    return new InvoiceConfigurationResponse(res.data.Ds);
  }
}
