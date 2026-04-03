import { I_DailyInvoiceMail, I_DailyInvoiceMailFinalResponse, I_DailyInvoiceMailUpdate, I_DailyInvoiceMailUpdateResponse, IAuthRepository } from "../../../repositories/IAuthRepository";

 
export class MailInvoiceUpdate {
  constructor(private readonly authRepository: IAuthRepository) { }

  async execute(mailData: I_DailyInvoiceMailUpdate): Promise<I_DailyInvoiceMailUpdateResponse> {
    return await this.authRepository.DailyInvoiceMailUpdate(mailData);
  }
} 