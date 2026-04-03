import {PaintersRepository} from '../../../infrastructure/repositories/Painters/painters.repositories';
import {I_LWPoint_Request} from '../../repositories/IPaintersRepository';

export class GetLWPointUseCase {
  constructor(private readonly LWPoint: PaintersRepository) {}

  async execute(data: I_LWPoint_Request): Promise<any> {
    return await this.LWPoint.getLWPoint(data);
  }
}
