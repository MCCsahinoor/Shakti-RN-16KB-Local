import {
  I_Prospective_Site_Request,
  IProspectiveSiteRepository,
} from '../../repositories/IProspectSiteRepository';

export class GetProspectiveSiteUseCase {
  constructor(private readonly Data: IProspectiveSiteRepository) {}
  async execute(data: I_Prospective_Site_Request): Promise<any> {
    return await this.Data.getProspectiveSiteList(data);
  }
}
