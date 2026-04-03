
import { I_Get_Debit_Notes_Details_Request, I_Get_Debit_Notes_Details_res, ILastInvoiceRepository } from '../../repositories/ILastInvoiceRepository';

export class DebitNotesDetailsUsecase {
    constructor(private readonly debitNotesDetails: ILastInvoiceRepository) { }
    async execute(data: I_Get_Debit_Notes_Details_Request): Promise<I_Get_Debit_Notes_Details_res> {
        return await this.debitNotesDetails.GetDebitNotesDetails(data);
    }
}
