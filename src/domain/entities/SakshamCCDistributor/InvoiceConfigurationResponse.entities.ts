import {InvoiceHeader, IInvoiceHeader} from './InvoiceHeader.entities';
import {InvoiceDetails, IInvoiceDetails} from './InvoiceDetails.entities';

export interface IInvoiceConfigurationResponse {
  invoiceHeader: InvoiceHeader[];
  invoiceDetails: InvoiceDetails[];
}

export class InvoiceConfigurationResponse {
  private readonly invoiceHeader: InvoiceHeader[];
  private readonly invoiceDetails: InvoiceDetails[];

  constructor(data: any[]) {
    this.invoiceHeader =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map((item: IInvoiceHeader) => new InvoiceHeader(item)) || [];
    this.invoiceDetails =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map((item: IInvoiceDetails) => new InvoiceDetails(item)) || [];
  }

  public get InvoiceHeader(): InvoiceHeader[] {
    return this.invoiceHeader;
  }

  public get InvoiceDetails(): InvoiceDetails[] {
    return this.invoiceDetails;
  }
}
