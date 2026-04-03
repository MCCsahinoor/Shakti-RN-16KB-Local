import {RetailerStockListResponse} from '../entities/SakshamCCDistributor/RetailerStockListResponse.entities';
import {RetailerStockDetailsResponse} from '../entities/SakshamCCDistributor/RetailerStockDetailsResponse.entities';

export interface ISakshamRetailerStockRepository {
  GetRetailerListVr1(
    params: IGetRetailerListVr1Params,
  ): Promise<RetailerStockListResponse>;
  GetDetail(params: IGetDetailParams): Promise<RetailerStockDetailsResponse>;
}

export interface IGetRetailerListVr1Params {
  Dlr_Code: string;
}

export interface IGetDetailParams {
  depot_code: string;
  retailer_code: string;
}
