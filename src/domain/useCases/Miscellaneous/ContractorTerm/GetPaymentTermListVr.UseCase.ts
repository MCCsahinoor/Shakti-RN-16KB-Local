import { I_Get_Payment_Term_List_Vr, IMiscellaneousRepository } from "../../../repositories/IMiscellaneousRepository";

export class GetPaymentTermListVrUseCase {
    constructor(private readonly PaymentTermListData: IMiscellaneousRepository) { }
    async execute(paymentTermListData: I_Get_Payment_Term_List_Vr): Promise<any> {
        return await this.PaymentTermListData.GetPaymentTermListVr1(paymentTermListData);
    }
}