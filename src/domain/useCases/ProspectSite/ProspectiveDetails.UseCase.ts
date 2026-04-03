import {
  I_Prospective_Details_Request,
  IProspectiveSiteRepository,
} from '../../repositories/IProspectSiteRepository';

export class GetProspectiveDetailsUseCase {
  constructor(private readonly Data: IProspectiveSiteRepository) {}
  async execute(data: I_Prospective_Details_Request): Promise<any> {
    return await this.Data.getProspectiveDetails(data);
  }
}
