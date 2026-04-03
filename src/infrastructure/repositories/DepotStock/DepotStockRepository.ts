import { DepotProductData } from "../../../domain/entities/Depot Stock/DepotProductData";
import { DepotSkuData } from "../../../domain/entities/Depot Stock/DepotSKUData";
import { I_DepotStock_Product_Request, I_DepotStock_Sku_Request, IDepotStockRepository } from "../../../domain/repositories/IDepotStockRepository";
import { ALL_ENDPOINTS } from "../../adopter/Endpoints/endpoint";
import { PrivateHTTP } from "../../adopter/http/PrivateHttp";



export class DepotStockRepository implements IDepotStockRepository {


     private readonly privateHttp: PrivateHTTP;
      constructor() {
        this.privateHttp = new PrivateHTTP();
      }


        async getDepotStockProductList(depotProductdata:I_DepotStock_Product_Request): Promise<any> {
          const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.GetPRDList,
            { params: depotProductdata },
          );
          const depotProductList = res.data?.Ds?.[0]?.Value || [];
          return {
            NoOfRecord: res.data?.NoOfRecord || 0,
             data: depotProductList.map((item: any) => new DepotProductData(item)),
             isValideUser: res.data?.UserValid?.ValidUserYN,
        
          };
       }



        async getDepotStockSkuList(depotSkudata:I_DepotStock_Sku_Request): Promise<any> {
          const res = await this.privateHttp.get<any>(
            ALL_ENDPOINTS.GetStockSkuListVr2,
            { params: depotSkudata },
          );
          const depotSkuList = res.data?.Ds?.[0]?.Value || [];
          console.log("this is depot sku-->" ,depotSkuList);
          return {
            NoOfRecord: res.data?.NoOfRecord || 0,
             data: depotSkuList.map((item: any) => new DepotSkuData(item)),
             isValideUser: res.data?.UserValid?.ValidUserYN,
        };
      
        }


}