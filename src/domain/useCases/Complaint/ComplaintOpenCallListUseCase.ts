import {ComplaintRepository} from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {IGetComplaintOpenCallListParams} from '../../repositories/IComplaintRepository';

export class ComplaintOpenCallListUseCase {
  constructor(private readonly complaintRepository: ComplaintRepository) {}

  async execute(params: IGetComplaintOpenCallListParams): Promise<any> {
    return this.complaintRepository.getComplaintOpenCallList(params);
  }
}
