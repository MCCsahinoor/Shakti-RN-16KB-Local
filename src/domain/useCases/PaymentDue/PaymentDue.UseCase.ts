import { I_Payment_Due_Request, IPaymentDueRepository } from "../../repositories/IPaymentDueRepository";
import { PaymentDueResponse } from "../../entities/PaymentDue/PaymentDueResponse";
export class GetPaymentDueUseCase {
    private readonly paymentDueRepository: IPaymentDueRepository;

    constructor(paymentDueRepository: IPaymentDueRepository) {
        this.paymentDueRepository = paymentDueRepository;
    }

    async execute(
        credentials: I_Payment_Due_Request,
    ): Promise<PaymentDueResponse> {
        return this.paymentDueRepository.GetPaymentDue(credentials);
    }
}
