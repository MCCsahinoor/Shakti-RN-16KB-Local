export interface PLCGetPainterListDataProps {
    painter_code: string,
    painter_mobile: string,
    painter_name: string,
    painter_guid: string,
    csat_rating: string,
    qualified_vol: number,
    approved_vol: number,
    rejected_vol: number,
    pending_vol: number,
    listPainterModel: string
}
export class PLCGetPainterListData {
    private readonly painter_code: string;
    private readonly painter_mobile: string;
    private readonly painter_name: string;
    private readonly painter_guid: string;
    private readonly csat_rating: string;
    private readonly qualified_vol: number;
    private readonly approved_vol: number;
    private readonly rejected_vol: number;
    private readonly pending_vol: number;
    private readonly listPainterModel: string;

    constructor(props: PLCGetPainterListDataProps) {
        this.painter_code = props.painter_code;
        this.painter_mobile = props.painter_mobile;
        this.painter_name = props.painter_name;
        this.painter_guid = props.painter_guid;
        this.csat_rating = props.csat_rating;
        this.qualified_vol = props.qualified_vol;
        this.approved_vol = props.approved_vol;
        this.rejected_vol = props.rejected_vol;
        this.pending_vol = props.pending_vol;
        this.listPainterModel = props.listPainterModel;
    }

    public get PainterCode(): string {
        return this.painter_code;
    }
    public get PainterMobile(): string {
        return this.painter_mobile;
    }

    public get PainterName(): string {
        return this.painter_name;
    }

    public get PainterGuid(): string {
        return this.painter_guid;
    }
    public get CsatRating(): string {
        return this.csat_rating;
    }
    public get QualifiedVol(): number {
        return this.qualified_vol;
    }

    public get ApprovedVol(): number {
        return this.approved_vol;
    }
    public get Rejected_vol(): number {
        return this.rejected_vol;
    }

    public get PendingVol(): number {
        return this.pending_vol;
    }

    public get ListPainterModel(): string {
        return this.listPainterModel;
    }

    public get PainterDisplayName(): string {
        return `${this.painter_name}  (${this.painter_code})`;
    }




}