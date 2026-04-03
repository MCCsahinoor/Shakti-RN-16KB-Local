import {ALL_ENDPOINTS} from '../../adopter/Endpoints/endpoint';
import {PrivateHTTP} from '../../adopter/http/PrivateHttp';
import {
  IDashboardDistInvlvl1Params,
  IDashboardDistInvlvl2Params,
  IDashboardDistInvlvl3Params,
  ISakshamOrderDashboardRepository,
} from '../../../domain/repositories/ISakshamOrderDashboardRepository';
import {DashboardDistInvlvl1Response} from '../../../domain/entities/SakshamCCDistributor/OrderEntryDashboardModel.entities';
import {DashboardDistInvlvl2Response} from '../../../domain/entities/SakshamCCDistributor/OrderEntryDashboard2Model.entities';
import {DashboardDistInvlvl3Response} from '../../../domain/entities/SakshamCCDistributor/OrderEntryDashboard3Response.entities';

interface IOrderDashboardResponse {
  UserValid: {
    ValidUserYN: string;
  };
  NoOfRecord: number;
  Ds: Array<{
    Key: string;
    Value: any[];
  }>;
}

export class SakshamOrderDashboardRepository
  implements ISakshamOrderDashboardRepository
{
  private readonly privateHttp: PrivateHTTP;

  constructor() {
    this.privateHttp = new PrivateHTTP();
  }

  async DashboardDistInvlvl1(
    params: IDashboardDistInvlvl1Params,
  ): Promise<DashboardDistInvlvl1Response> {
    const res = await this.privateHttp.get<IOrderDashboardResponse>(
      ALL_ENDPOINTS.DashboardDistInvlvl1,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DashboardDistInvlvl1Response([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DashboardDistInvlvl1Response([]);
    }

    return new DashboardDistInvlvl1Response(res.data.Ds);
  }

  async DashboardDistInvlvl2(
    params: IDashboardDistInvlvl2Params,
  ): Promise<DashboardDistInvlvl2Response> {
    const res = await this.privateHttp.get<IOrderDashboardResponse>(
      ALL_ENDPOINTS.DashboardDistInvlvl2,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DashboardDistInvlvl2Response([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DashboardDistInvlvl2Response([]);
    }

    return new DashboardDistInvlvl2Response(res.data.Ds);
  }

  async DashboardDistInvlvl3(
    params: IDashboardDistInvlvl3Params,
  ): Promise<DashboardDistInvlvl3Response> {
    const res = await this.privateHttp.get<any>(
      ALL_ENDPOINTS.DashboardDistInvlvl3,
      {params},
    );

    if (
      !res?.data ||
      !res.data.UserValid ||
      res.data.UserValid.ValidUserYN !== 'Y'
    ) {
      return new DashboardDistInvlvl3Response([]);
    }

    if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
      return new DashboardDistInvlvl3Response([]);
    }

    return new DashboardDistInvlvl3Response(res.data?.Ds || []);
  }
}
