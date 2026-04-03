import {
  I_SellOut_Details_Request,
  ISellOutSchemeRepository,
} from '../../../repositories/ISellOutRepository';

export class GetSellOutDetailsUseCase {
  constructor(private readonly Data: ISellOutSchemeRepository) {}
  async execute(data: I_SellOut_Details_Request): Promise<any> {
    return await this.Data.getSellOutDetails(data);
  }
}
