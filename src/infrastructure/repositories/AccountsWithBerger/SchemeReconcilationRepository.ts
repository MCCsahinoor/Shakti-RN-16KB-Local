import {
  IGetDistributorApplicableDealerListVr1Params,
  IGetSchemeReconcilationParams,
  ISchemeReconcilationRepository,
} from '../../../domain/repositories/ISchemeReconcilationRepository';
import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {CREATE_FORMDATA} from '../../services/network/network';
import {
  DistributorApplicableDealerList,
  DistributorApplicableDealerListResponse,
  DistributorApplicableDealerListResult,
} from '../../../domain/entities/AccountsWithBerger/DistributorApplicableDealerList';

export class SchemeReconcilationRepository
  implements ISchemeReconcilationRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async GetSchemeReconcilation_Vr1(
    params: IGetSchemeReconcilationParams,
  ): Promise<any> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetSchemeReconcilation_Vr1,
      {params},
    );
    return res?.data;
  }

  async GetDistributorApplicableDealerListVr1(
    params: IGetDistributorApplicableDealerListVr1Params,
  ): Promise<DistributorApplicableDealerListResult> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.GetDistributorApplicableDealerListVr1,
      {params},
    );
    return res?.data
      ? DistributorApplicableDealerList.processResponse(
          res.data as DistributorApplicableDealerListResponse,
        )
      : {result: [], isValid: false};
  }
}
