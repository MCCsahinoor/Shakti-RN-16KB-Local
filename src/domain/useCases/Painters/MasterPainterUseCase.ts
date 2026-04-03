import { PaintersRepository } from '../../../infrastructure/repositories/Painters/painters.repositories';
import { I_MasterPainter_Request } from '../../repositories/IPaintersRepository';

export class GetMasterPainterUseCase {
  constructor(private readonly Painter: PaintersRepository) { }

  async execute(data: I_MasterPainter_Request): Promise<any> {
    return await this.Painter.getMasterPainterDetails(data);
  }
}
