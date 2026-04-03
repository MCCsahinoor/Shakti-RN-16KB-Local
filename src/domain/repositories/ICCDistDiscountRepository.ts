import {CCDistDiscountResponse} from '../entities/SakshamCCDistributor/CCDistDiscountResponse.entities';

export interface ICCDistDiscountRepository {
  DiscountGetDetails(
    params: IGetCCDistDiscountDetailsParams,
  ): Promise<CCDistDiscountResponse>;
  DiscountSubmit(params: IDiscountSubmitParams): Promise<any>;
}

export interface IGetCCDistDiscountDetailsParams {
  DealerCode: string;
}

export interface IDiscountSubmitParams {
  DiscountJson: any;
}
