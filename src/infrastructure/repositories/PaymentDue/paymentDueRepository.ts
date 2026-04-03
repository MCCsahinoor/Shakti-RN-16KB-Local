import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { CREATE_FORMDATA } from '../../services/network/network';
import { I_Payment_Due_Request, IPaymentDueRepository } from '../../../domain/repositories/IPaymentDueRepository';
import { PaymentDueResponse } from '../../../domain/entities/PaymentDue/PaymentDueResponse';

interface IPaymentDueResponse {
    UserValid: {
        ValidUserYN: string;
    };
    NoOfRecord: number;
    UsedToken: number;
    Ds: Array<{
        Key: string;
        Value: any[];
    }>;
}


export class PaymentDueRepository implements IPaymentDueRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetPaymentDue(
        credentials: I_Payment_Due_Request,
    ): Promise<PaymentDueResponse> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IPaymentDueResponse>(
            ALL_ENDPOINTS.GetPaymentDue,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } },
        );
        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new PaymentDueResponse([]);
        }
        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new PaymentDueResponse([]);
        }

        return new PaymentDueResponse(res.data.Ds);
    }
}
