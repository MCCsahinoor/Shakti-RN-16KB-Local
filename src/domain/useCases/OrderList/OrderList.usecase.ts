import { OrderListResponse } from '../../entities/OrderList/OrderListResponse';
import { I_Order_List_Request, IOrderListRepository } from '../../repositories/IOrderListRepository';

export class GetOrderListUseCase {
    private readonly orderListRepository: IOrderListRepository;

    constructor(orderListRepository: IOrderListRepository) {
        this.orderListRepository = orderListRepository;
    }

    async execute(
        credentials: I_Order_List_Request,
    ): Promise<OrderListResponse> {
        return this.orderListRepository.GetOrderList(credentials);
    }
}
