import {ComplaintRepository} from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {IGetComplaintOpenCallDetailsParams} from '../../repositories/IComplaintRepository';
export class GetComplaintOpenCallDetailsUseCase {
  constructor(private complaintRepository: ComplaintRepository) {}

  async execute(params: IGetComplaintOpenCallDetailsParams): Promise<any> {
    return this.complaintRepository.GetComplaintOpenCallDetails(params);
  }
}
