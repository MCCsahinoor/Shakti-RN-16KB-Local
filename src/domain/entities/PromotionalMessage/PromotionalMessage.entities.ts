export interface IPromotionalMessageData {
    pmm_id: number;
    pmm_type: string;
    pmm_from_date: Date;
    pmm_to_date: Date;
    pmm_desc: string;
    pmm_content: string;
    pmm_duration_secs: number;
    listPromotionalMessageModel: null;
}

export class PromotionalMessageData {
    private readonly _pmm_id: number;
    private readonly _pmm_type: string;
    private readonly _pmm_from_date: Date;
    private readonly _pmm_to_date: Date;
    private readonly _pmm_desc: string;
    private readonly _pmm_content: string;
    private readonly _pmm_duration_secs: number;
    private readonly _listPromotionalMessageModel: null;

    constructor(data: IPromotionalMessageData) {
        this._pmm_id = data.pmm_id;
        this._pmm_type = data.pmm_type;
        this._pmm_from_date = data.pmm_from_date;
        this._pmm_to_date = data.pmm_to_date;
        this._pmm_desc = data.pmm_desc;
        this._pmm_content = data.pmm_content;
        this._pmm_duration_secs = data.pmm_duration_secs;
        this._listPromotionalMessageModel = data.listPromotionalMessageModel;
    }

    public get PmmId(): number {
        return this._pmm_id;
    }

    public get PmmType(): string {
        return this._pmm_type;
    }

    public get PmmFromDate(): Date {
        return this._pmm_from_date;
    }

    public get PmmToDate(): Date {
        return this._pmm_to_date;
    }

    public get PmmDesc(): string {
        return this._pmm_desc;
    }

    public get PmmContent(): string {
        return this._pmm_content;
    }

    public get PmmDurationSecs(): number {
        return this._pmm_duration_secs;
    }

    public get ListPromotionalMessageModel(): null {
        return this._listPromotionalMessageModel;
    }

}
