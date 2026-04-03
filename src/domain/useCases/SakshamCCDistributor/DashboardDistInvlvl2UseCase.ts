import {SakshamOrderDashboardRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import {
  IDashboardDistInvlvl2Params,
  ISakshamOrderDashboardRepository,
} from '../../repositories/ISakshamOrderDashboardRepository';

export class DashboardDistInvlvl2UseCase {
  constructor(private readonly repository: ISakshamOrderDashboardRepository) {
    this.repository = new SakshamOrderDashboardRepository();
  }

  async execute(params: IDashboardDistInvlvl2Params): Promise<any> {
    return this.repository.DashboardDistInvlvl2(params);
  }
}
