import {
  RetailerInvoiceHeaderItem,
  IRetailerInvoiceHeaderItem,
} from './RetailerInvoiceHeaderItem.entities';
import {
  RetailerInvoiceDetailItem,
  IRetailerInvoiceDetailItem,
} from './RetailerInvoiceDetailItem.entities';

export interface IRetailerInvoiceGetDetailResponse {
  invoiceHeader: RetailerInvoiceHeaderItem[];
  invoiceDetails: RetailerInvoiceDetailItem[];
}

export class RetailerInvoiceGetDetailResponse {
  private readonly invoiceHeader: RetailerInvoiceHeaderItem[];
  private readonly invoiceDetails: RetailerInvoiceDetailItem[];

  constructor(data: any[]) {
    this.invoiceHeader =
      data
        .find(item => item.Key === 'Table0')
        ?.Value?.map(
          (item: IRetailerInvoiceHeaderItem) =>
            new RetailerInvoiceHeaderItem(item),
        ) || [];
    this.invoiceDetails =
      data
        .find(item => item.Key === 'Table1')
        ?.Value?.map(
          (item: IRetailerInvoiceDetailItem) =>
            new RetailerInvoiceDetailItem(item),
        ) || [];
  }

  public get InvoiceHeader(): RetailerInvoiceHeaderItem[] {
    return this.invoiceHeader;
  }

  public get InvoiceDetails(): RetailerInvoiceDetailItem[] {
    return this.invoiceDetails;
  }

  public get FirstInvoiceHeader(): RetailerInvoiceHeaderItem | null {
    return this.invoiceHeader.length > 0 ? this.invoiceHeader[0] : null;
  }

  public get HasInvoiceHeader(): boolean {
    return this.invoiceHeader.length > 0;
  }

  public get HasInvoiceDetails(): boolean {
    return this.invoiceDetails.length > 0;
  }

  public get InvoiceDetailsCount(): number {
    return this.invoiceDetails.length;
  }

  public get InvoiceHeaderCount(): number {
    return this.invoiceHeader.length;
  }

  public get TotalItems(): number {
    return this.invoiceHeader.length + this.invoiceDetails.length;
  }
}
