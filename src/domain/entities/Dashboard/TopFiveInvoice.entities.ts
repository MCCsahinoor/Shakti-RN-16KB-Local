import { formatIndianCurrency } from "../../../presentation/utils/formatIndianCurrency";

export interface ITopFiveInvoiceProps {
    InvoiceDate: string;
    InvoiceNo: string;
    InvoiceValue: number;
}

export class TopFiveInvoice {
    private readonly InvoiceDate: string;
    private readonly InvoiceNo: string;
    private readonly InvoiceValue: number;

    constructor(props: ITopFiveInvoiceProps) {
        this.InvoiceDate = props.InvoiceDate;
        this.InvoiceNo = props.InvoiceNo;
        this.InvoiceValue = props.InvoiceValue;
    }

    public get Date(): string {
        return this.InvoiceDate;
    }

    public get InvoiceNumber(): string {
        return this.InvoiceNo;
    }

    public get Value(): number {
        return this.InvoiceValue;
    }

    public get InvoiceValueFormatted(): string {
        return formatIndianCurrency(this.InvoiceValue);
    }

    public invoiceIntoJSON() {
        const { InvoiceDate, InvoiceNo, InvoiceValue } = this;
        return {
            Date: InvoiceDate,
            InvoiceNumber: InvoiceNo,
            Value: InvoiceValue,
            InvoiceValueFormatted: formatIndianCurrency(InvoiceValue)
        };
    }

}