export interface DisplaySchemeListDataProps {
    ds_id: number,
    ds_name: string,
    ds_from_date: string,
    ds_to_date: string,
}
export class DisplaySchemeListData {
    private readonly ds_id: number;
    private readonly ds_name: string;
    private readonly ds_from_date: string;
    private readonly ds_to_date: string;

    constructor(props: DisplaySchemeListDataProps) {
        this.ds_id = props.ds_id;
        this.ds_name = props.ds_name;
        this.ds_from_date = props.ds_from_date;
        this.ds_to_date = props.ds_to_date;
    }

    public get DsId(): number {
        return this.ds_id;
    }
    public get DsName(): string {
        return this.ds_name;
    }

    public get DsFromDate(): string {
        return this.ds_from_date;
    }

    public get DsToDate(): string {
        return this.ds_to_date;
    }

}