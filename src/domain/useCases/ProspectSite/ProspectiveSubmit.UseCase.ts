import {
  I_Prospective_Submit_Request,
  IProspectiveSiteRepository,
} from '../../repositories/IProspectSiteRepository';

export class GetProspectiveSubmitUseCase {
  constructor(private readonly Data: IProspectiveSiteRepository) {}
  async execute(data: I_Prospective_Submit_Request): Promise<any> {
    return await this.Data.getProspectiveSubmit(data);
  }
}
