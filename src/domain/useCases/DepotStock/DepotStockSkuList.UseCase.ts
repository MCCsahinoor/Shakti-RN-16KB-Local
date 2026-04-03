import { DepotStockRepository } from "../../../infrastructure/repositories/DepotStock/DepotStockRepository";
import { I_DepotStock_Sku_Request } from "../../repositories/IDepotStockRepository";




export class GetDepotStockSkuUseCase {
  constructor(private readonly SkuList: DepotStockRepository) {}
  async execute(data: I_DepotStock_Sku_Request): Promise<any> {
    return await this.SkuList.getDepotStockSkuList(data);
  }
}