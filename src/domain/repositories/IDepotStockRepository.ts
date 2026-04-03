



export interface I_DepotStock_Product_Request {
  UserId: string;
  PrdDesc: string;
}


export interface I_DepotStock_Sku_Request {
  UserId: string;
  jsonstr: any;
  Dlr_Code:string
}


export interface IDepotStockRepository {
  getDepotStockProductList(data:I_DepotStock_Product_Request ): Promise<any>;
  getDepotStockSkuList(data:I_DepotStock_Sku_Request):Promise<any>

}