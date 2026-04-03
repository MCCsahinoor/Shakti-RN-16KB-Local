import {
  I_SalesTeamDetailsList_Request,
  ISalesTeamListRepository,
} from '../../repositories/ISalesTeamRepository';

export class GetSalesTeamDetailsListUseCase {
  constructor(private readonly Data: ISalesTeamListRepository) {}
  async execute(salesTeamData: I_SalesTeamDetailsList_Request): Promise<any> {
    return await this.Data.getSalesTeamDetails(salesTeamData);
  }
}
