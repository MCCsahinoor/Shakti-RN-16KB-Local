export interface IRetailerListData {
    RTLR_CODE: string;
    RTLR_NAME: string;
    SEQ: number;
    DEPOT_CODE: string;
    listDashboardRetailerModel: any;
}

export class RetailerList {
    private readonly RTLR_CODE: string;
    private readonly RTLR_NAME: string;
    private readonly SEQ: number;
    private readonly DEPOT_CODE: string;
    private readonly listDashboardRetailerModel: any;

    constructor(props: IRetailerListData) {
        this.RTLR_CODE = props.RTLR_CODE;
        this.RTLR_NAME = props.RTLR_NAME;
        this.SEQ = props.SEQ;
        this.DEPOT_CODE = props.DEPOT_CODE;
        this.listDashboardRetailerModel = props.listDashboardRetailerModel;
    }

    public get RetailerCode(): string {
        return this.RTLR_CODE;
    }

    public get RetailerName(): string {
        return this.RTLR_NAME;
    }

    public get Sequence(): number {
        return this.SEQ;
    }

    public get DepotCode(): string {
        return this.DEPOT_CODE;
    }

    public get ListDashboardRetailerModel(): any {
        return this.listDashboardRetailerModel;
    }
}
