import {IInsertCBComplaintRatingParams} from '../../repositories/IComplaintRepository';
import {ComplaintRepository} from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
export class InsertCBComplaintRatingUseCase {
  constructor(private complaintRepository: ComplaintRepository) {}

  async execute(params: IInsertCBComplaintRatingParams): Promise<any> {
    return this.complaintRepository.InsertCBComplaintRating(params);
  }
}
