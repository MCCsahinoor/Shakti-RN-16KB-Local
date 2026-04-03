import { I_DailyInvoiceMail, I_DailyInvoiceMailFinalResponse, IAuthRepository } from "../../../repositories/IAuthRepository";

 
export class DailyInvoiceMailDetails {
  constructor(private readonly authRepository: IAuthRepository) { }

  async execute(mailData: I_DailyInvoiceMail): Promise<I_DailyInvoiceMailFinalResponse> {
    return await this.authRepository.DailyInvoiceMail(mailData);
  }
} 