export interface ISakshamUnservicedOrderRepository {
  InvoiceUnservicedRetailers(
    params: IInvoiceUnservicedRetailersParams,
  ): Promise<any>;
  InvoiceUnservicedOrders(params: IInvoiceUnservicedOrdersParams): Promise<any>;
  SakshamInvoiceInsertUpdate(
    params: ISakshamInvoiceInsertUpdateParams,
  ): Promise<any>;
  InvoiceUpdateNoService(params: IInvoiceUpdateNoServiceParams): Promise<any>;
  OrderEntryInvoiceValidate(
    params: IOrderEntryInvoiceValidateParams,
  ): Promise<any>;
}

export interface IInvoiceUnservicedRetailersParams {
  dist_code: string;
}

export interface IInvoiceUnservicedOrdersParams {
  dist_code: string;
  rtlr_code: string;
}

export interface ISakshamInvoiceInsertUpdateParams {
  jsonstr: any;
}

export interface IInvoiceUpdateNoServiceParams {
  order_hdr_id: string;
}

export interface IOrderEntryInvoiceValidateParams {
  dist_code: string;
  rtlr_code: string;
}
