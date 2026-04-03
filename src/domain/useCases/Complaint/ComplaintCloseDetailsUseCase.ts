import {IGetComplaintCloseDetailsParams} from '../../repositories/IComplaintRepository';
import ComplaintRepository from '../../../infrastructure/repositories/Complaint/ComplaintRepository';

export class ComplaintCloseDetailsUseCase {
  constructor(private readonly complaintRepository: ComplaintRepository) {}

  async execute(params: IGetComplaintCloseDetailsParams): Promise<any> {
    return this.complaintRepository.GetComplaintCloseDetails(params);
  }
}
