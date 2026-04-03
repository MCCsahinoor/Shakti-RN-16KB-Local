import {SakshamOrderDashboardRepository} from '../../../infrastructure/repositories/SakshamCCDistributor/SakshamOrderDashboardRepository';
import {
  IDashboardDistInvlvl1Params,
  ISakshamOrderDashboardRepository,
} from '../../repositories/ISakshamOrderDashboardRepository';

export class DashboardDistInvlvl1UseCase {
  constructor(private readonly repository: ISakshamOrderDashboardRepository) {
    this.repository = new SakshamOrderDashboardRepository();
  }

  async execute(params: IDashboardDistInvlvl1Params): Promise<any> {
    return this.repository.DashboardDistInvlvl1(params);
  }
}
