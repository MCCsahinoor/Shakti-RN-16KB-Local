import {SakshamOrderDashboardRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import {
  IDashboardDistInvlvl3Params,
  ISakshamOrderDashboardRepository,
} from '../../repositories/ISakshamOrderDashboardRepository';

export class DashboardDistInvlvl3UseCase {
  constructor(private readonly repository: ISakshamOrderDashboardRepository) {
    this.repository = new SakshamOrderDashboardRepository();
  }

  async execute(params: IDashboardDistInvlvl3Params): Promise<any> {
    return this.repository.DashboardDistInvlvl3(params);
  }
}
