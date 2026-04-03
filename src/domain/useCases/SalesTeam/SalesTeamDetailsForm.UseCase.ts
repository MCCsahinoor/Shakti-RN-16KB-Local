import {SalesTeamRepository} from '../../../infrastructure/repositories/SalesTeam/SalesTeamRepository';
import {
  I_SalesTeamDetails_Submit_Request,
  ISalesTeamListRepository,
} from '../../repositories/ISalesTeamRepository';

export class GetSalesTeamDetailsFormUseCase {
  constructor(private readonly Data: ISalesTeamListRepository) {}
  async execute(salesTeamdata: any): Promise<any> {
    return await this.Data.getSalesTeamDetailsSubmit(salesTeamdata);
  }
}
