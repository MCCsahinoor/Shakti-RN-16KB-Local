import {ComplaintRepository} from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {IInsertCBComplaintParams} from '../../repositories/IComplaintRepository';
export class InsertCBComplaintUseCase {
  constructor(private readonly complaintRepository: ComplaintRepository) {}

  async execute(params: IInsertCBComplaintParams): Promise<any> {
    return this.complaintRepository.InsertCBComplaint(params);
  }
}
