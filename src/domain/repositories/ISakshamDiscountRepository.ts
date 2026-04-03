export interface ISakshamDiscountRepository {
  getOrderEntryDiscountValidate(
    params: IGetOrderEntryDiscountValidateParams,
  ): Promise<any>;
  getOrderEntryDiscountDetail(
    params: IGetOrderEntryDiscountDetailParams,
  ): Promise<any>;
  orderEntryDiscountInsertUpdate(
    params: IOrderEntryDiscountInsertUpdateParams,
  ): Promise<any>;
}

export interface IGetOrderEntryDiscountValidateParams {
  dist_code: string;
}

export interface IGetOrderEntryDiscountDetailParams {
  dist_code: string;
}

export interface IOrderEntryDiscountInsertUpdateParams {
  jsonstr: any;
}
