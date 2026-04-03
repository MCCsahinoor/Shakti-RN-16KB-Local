import {
  I_BulkInsertUpdateDealerPainter_Request,
  IContratorApprovalRepository,
} from '../../repositories/IContractorApprovalRepository';

export class BulkInsertUpdateDealerPainterUseCase {
  constructor(
    private readonly ContractorApprovalRepository: IContratorApprovalRepository,
  ) {
    this.ContractorApprovalRepository = ContractorApprovalRepository;
  }
  async execute(data: I_BulkInsertUpdateDealerPainter_Request[]): Promise<any> {
    return await this.ContractorApprovalRepository.bulkinsertUpdateDealerPainter(
      data,
    );
  }
}
