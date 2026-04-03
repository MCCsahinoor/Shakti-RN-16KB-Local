import {BillingInfoRetailerListResponse} from '../entities/SakshamCCDistributor/BillingInfoRetailerListResponse.entities';
import {BillingInfoValidateResponse} from '../entities/SakshamCCDistributor/BillingInfoValidateResponse.entities';
import {BillingInfoDetailResponse} from '../entities/SakshamCCDistributor/BillingInfoDetailResponse.entities';
import {StateResponse} from '../entities/SakshamCCDistributor/StateResponse.entities';

export interface IBillingInfoRepository {
  OrderEntryBillingInfoValidate(
    params: IOrderEntryBillingInfoValidateParams,
  ): Promise<BillingInfoValidateResponse>;
  GetOrderEntryBillingInfoRetailerList(
    params: IGetOrderEntryBillingInfoRetailerListParams,
  ): Promise<BillingInfoRetailerListResponse>;
  GetState(): Promise<StateResponse>;
  GetOrderEntryBillingInfoDetail(
    params: IGetOrderEntryBillingInfoDetailParams,
  ): Promise<BillingInfoDetailResponse>;
  OrderEntryBillingInfoInsertUpdate(
    params: IOrderEntryBillingInfoInsertUpdateParams,
  ): Promise<any>;
}

export interface IOrderEntryBillingInfoValidateParams {
  dist_code: string;
}

export interface IGetOrderEntryBillingInfoRetailerListParams {
  dist_code: string;
}

export interface IGetOrderEntryBillingInfoDetailParams {
  rtlr_code: string;
}

export interface IOrderEntryBillingInfoInsertUpdateParams {
  jsonstr: any;
}

// Form data interface
export interface IBillingDetailsFormData {
  name: string;
  address: string;
  city: string;
  pin: string;
  tel: string;
  email: string;
  state: string;
  gstin_yn: string;
  gstin?: string;
}

// Initial form data
export const InitialBillingDetailsFormData: IBillingDetailsFormData = {
  name: '',
  address: '',
  city: '',
  pin: '',
  tel: '',
  email: '',
  state: '',
  gstin_yn: '',
  gstin: '',
};
