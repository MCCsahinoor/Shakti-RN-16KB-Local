export interface IGetLeadMaterialListData {
    lmm_id: string;
    row_no: string;
    lead_id: string;
    created_date: string;
    aprv_yn: string;
    dlr_aprv_status: string;
    total_value: string;
    total_volume: string;
}

export class GetLeadMaterialListData {
    private readonly lmm_id: string;
    private readonly row_no: string;
    private readonly lead_id: string;
    private readonly created_date: string;
    private readonly aprv_yn: string;
    private readonly dlr_aprv_status: string;
    private readonly total_value: string;
    private readonly total_volume: string;

    constructor(props: IGetLeadMaterialListData) {
        this.lmm_id = props.lmm_id;
        this.row_no = props.row_no;
        this.lead_id = props.lead_id;
        this.created_date = props.created_date;
        this.aprv_yn = props.aprv_yn;
        this.dlr_aprv_status = props.dlr_aprv_status;
        this.total_value = props.total_value;
        this.total_volume = props.total_volume;
    }

    public get LeadId(): string {
        return this.lead_id;
    }

    public get CreatedDate(): string {
        return this.created_date;
    }

    public get AprvYn(): string {
        return this.aprv_yn;
    }

    public get DlrAprvStatus(): string {
        return this.dlr_aprv_status;
    }

    public get TotalValue(): string {
        return this.total_value;
    }

    public get RowNo(): string {
        return this.row_no;
    }

    public get LmmId(): string {
        return this.lmm_id;
    }

    public get TotalVolume(): string {
        return this.total_volume;
    }
}