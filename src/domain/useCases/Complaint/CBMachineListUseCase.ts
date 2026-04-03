import {ComplaintRepository} from '../../../infrastructure/repositories/Complaint/ComplaintRepository';
import {IGetCBMachineListParams} from '../../repositories/IComplaintRepository';

export class CBMachineListUseCase {
  constructor(private readonly complaintRepository: ComplaintRepository) {}

  async execute(params: IGetCBMachineListParams): Promise<any> {
    return this.complaintRepository.getCBMachineList(params);
  }
}
