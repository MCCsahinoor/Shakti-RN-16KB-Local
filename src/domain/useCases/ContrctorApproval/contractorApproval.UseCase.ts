import {IContratorApprovalRepository} from '../../repositories/IContractorApprovalRepository';

export class GetContrctorApprovalUseCase {
  constructor(private readonly Data: IContratorApprovalRepository) {}
  async execute(): Promise<any> {
    return await this.Data.getContrctorApproval();
  }
}
