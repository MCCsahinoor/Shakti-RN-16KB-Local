import { PrivateHTTP } from '../../adopter/http/PrivateHttp';
import { ALL_ENDPOINTS } from '../../adopter/Endpoints/endpoint';
import { CREATE_FORMDATA } from '../../services/network/network';
import { I_Order_List_Request, IOrderListRepository } from '../../../domain/repositories/IOrderListRepository';
import { OrderListResponse } from '../../../domain/entities/OrderList/OrderListResponse';

interface IOrderListResponse {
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


export class OrderListRepository implements IOrderListRepository {
    private readonly privateHttp: PrivateHTTP;

    constructor() {
        this.privateHttp = new PrivateHTTP({ allowHeaders: true });
    }

    async GetOrderList(
        credentials: I_Order_List_Request,
    ): Promise<OrderListResponse> {
        const formData = credentials ? CREATE_FORMDATA(credentials) : null;
        const res = await this.privateHttp.post<IOrderListResponse>(
            ALL_ENDPOINTS.GetOrderList,
            formData,
            { headers: { 'Content-Type': 'multipart/form-data' } },
        );
        if (
            !res?.data ||
            !res.data.UserValid ||
            res.data.UserValid.ValidUserYN !== 'Y'
        ) {
            return new OrderListResponse([]);
        }
        if (!Array.isArray(res.data.Ds) || res.data.Ds.length === 0) {
            return new OrderListResponse([]);
        }

        return new OrderListResponse(res.data.Ds);
    }
}
