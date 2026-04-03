import { CommonPagination } from "../Common/CommonPagination.entities";
import { PaymentDueDetailsData } from "./PaymentDueDetails";

export interface IPaymentDueResponse {
    details: PaymentDueDetailsData[];
    pagination: CommonPagination[];
}

export class PaymentDueResponse {
    private readonly paymentDue: PaymentDueDetailsData[];
    private readonly pagination: CommonPagination[];

    constructor(data: any[]) {
        this.paymentDue =
            data
                .find(item => item.Key === 'Table0')
                ?.Value?.map((item: any) => new PaymentDueDetailsData(item)) || [];
        this.pagination =
            data
                .find(item => item.Key === 'Table1')
                ?.Value?.map((item: any) => new CommonPagination(item)) || [];
    }

    public get PaymentDue(): PaymentDueDetailsData[] {
        return this.paymentDue;
    }

    public get Pagination(): CommonPagination[] {
        return this.pagination;
    }

}
