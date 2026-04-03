import { PriceImageDeta } from '../entities/PriceList/PriceCategoryImage';

export interface I_Product_Image_List_Request {
  UserId: string;
}
export interface I_Product_List_Request {
  UserId: string;
  PrdDesc: string;
}

// SKU LIST request
export interface I_SKU_List_Request {
  UserId: string;
  jsonstr: any;

}
// STOCK SHADE LIST request 

export interface I_StockShade_List_Request {
  UserId?: number;
  jsonstr: any;
  keyword?: any;
}

// STOCK PRODUCTDATA  LIST PAYLOAD

export interface I_ProductData_List_Request {
  UserId: string;
  jsonstr: string;
}
// brandList request
export interface I_Brand_List_Request {
  UserId: string;
  cat_id: string;
}

//  shade list
export interface I_Product_Shade_List_Request {
  UserId: string;
  PrdCode: string;
  ShdDesc: '';
}

export interface IProductImaeListRes {
  NoOfRecord: number;
  data: PriceImageDeta;
  isValideUser: string;
}

export interface IProductShadeListRes {
  NoOfRecord: number;
  data: PriceImageDeta;
  isValideUser: string;
}

export interface IPriceListRepository {
  getProductList(data: I_Product_List_Request): Promise<any>;
  getProductImageList(
    data: I_Product_Image_List_Request,
  ): Promise<IProductImaeListRes>;
  getProductShadeList(data: I_Product_Shade_List_Request): Promise<any>;
  getBrandList(data: I_Brand_List_Request): Promise<any>;
  getStockProductDataList(data: I_ProductData_List_Request): Promise<any>;
  getStockShadeDataList(data: I_StockShade_List_Request): Promise<any>;
  getSkuList(data: I_SKU_List_Request): Promise<any>
}
