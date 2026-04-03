
import { I_Get_Credit_Notes_Details_Request, I_Get_Credit_Notes_Details_res, ILastInvoiceRepository } from '../../repositories/ILastInvoiceRepository';

export class CreditNotesDetailsUsecase {
    constructor(private readonly creditNotesDetails: ILastInvoiceRepository) { }
    async execute(data: I_Get_Credit_Notes_Details_Request): Promise<I_Get_Credit_Notes_Details_res> {
        return await this.creditNotesDetails.GetCreditNotesDetails(data);
    }
}
