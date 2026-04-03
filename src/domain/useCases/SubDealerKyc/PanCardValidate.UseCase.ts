import {
  I_PanValidate_Request,
  ISubDealerKycRepository,
} from '../../repositories/ISubDealerKycRepository';

export class GetPanCardValidateUseCase {
  constructor(private readonly KycData: ISubDealerKycRepository) {}

  async execute(data: I_PanValidate_Request): Promise<any> {
    return await this.KycData.getPanRequest(data);
  }
}
