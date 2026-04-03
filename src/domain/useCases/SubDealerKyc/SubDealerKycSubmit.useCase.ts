import {
  I_FormDataItem,
  ISubDealerKycRepository,
} from '../../repositories/ISubDealerKycRepository';

export class SubDealerKycSubmitUseCase {
  constructor(
    private readonly SubDealerKycRepository: ISubDealerKycRepository,
  ) {
    this.SubDealerKycRepository = SubDealerKycRepository;
  }
  async execute(Kycdata: I_FormDataItem[]): Promise<any> {
    return await this.SubDealerKycRepository.SubDealerKycSubmit(Kycdata);
  }
}
