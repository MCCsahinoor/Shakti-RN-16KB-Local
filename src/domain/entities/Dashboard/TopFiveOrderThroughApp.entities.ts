export interface ITopFiveTableDataProps {
    OrderDate: string;
    OrderNo: string;
    OrderValue: number;
    Status: string;
}


export class TopFiveOrderThroughApp {
    private readonly OrderDate: string;
    private readonly OrderNo: string;
    private readonly OrderValue: number;
    private readonly Status: string;

    constructor(props: ITopFiveTableDataProps) {
        this.OrderDate = props.OrderDate;
        this.OrderNo = props.OrderNo;
        this.OrderValue = props.OrderValue;
        this.Status = props.Status;
    }

    public get Date(): string {
        return this.OrderDate;
    }

    public get OrderNumber(): string {
        return this.OrderNo;
    }

    public get Value(): number {
        return this.OrderValue;
    }

    public get OrderStatus(): string {
        return this.Status;
    }

    public orderThroughAppIntoJSON() {
        const { OrderDate, OrderNo, OrderValue, Status } = this;
        return {
            Date: OrderDate,
            OrderNumber: OrderNo,
            Value: OrderValue,
            OrderStatus: Status
        };
    }
}