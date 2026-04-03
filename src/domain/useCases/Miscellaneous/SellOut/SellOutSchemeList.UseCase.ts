import {
  I_SellOut_Scheme_Request,
  ISellOutSchemeRepository,
} from '../../../repositories/ISellOutRepository';

export class GetSellOutSchemeUseCase {
  constructor(private readonly Data: ISellOutSchemeRepository) {}
  async execute(data: I_SellOut_Scheme_Request): Promise<any> {
    return await this.Data.getSellOutScheme(data);
  }
}
