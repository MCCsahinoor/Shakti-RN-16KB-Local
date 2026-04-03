import { PaymentDueResponse } from "../entities/PaymentDue/PaymentDueResponse";
export interface I_Payment_Due_Request {
    dealerCode: string;
    childCode: string;
    indicator: string;
    pgNo: number;
    fromDate: string;
    toDate: string;
}

export interface IPaymentDueRepository {
    GetPaymentDue(credentials: I_Payment_Due_Request): Promise<PaymentDueResponse>;
}





