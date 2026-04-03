import {PaintersRepository} from '../../../infrastructure/repositories/Painters/painters.repositories';
import {I_ToolPurchased_Request} from '../../repositories/IPaintersRepository';

export class GetToolsPurchasedUseCase {
  constructor(private readonly ToolsPurchased: PaintersRepository) {}

  async execute(data: I_ToolPurchased_Request): Promise<any> {
    return await this.ToolsPurchased.getToolPurchased(data);
  }
}
