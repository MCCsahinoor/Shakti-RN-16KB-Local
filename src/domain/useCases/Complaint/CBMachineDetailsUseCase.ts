import ComplaintRepository from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {IGetCBMachineDetailsParams} from '../../repositories/IComplaintRepository';

export class CBMachineDetailsUseCase {
  constructor(private readonly complaintRepository: ComplaintRepository) {}

  async execute(params: IGetCBMachineDetailsParams): Promise<any> {
    return this.complaintRepository.getCBMachineDetails(params);
  }
}
