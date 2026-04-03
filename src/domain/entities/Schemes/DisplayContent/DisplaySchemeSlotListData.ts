export interface DisplaySchemeSlotListDataProps {
    dss_slot_id: number,
    dss_scheme_id: number,
    dss_name: string,
    dss_from_date: string,
    dss_to_date: string,
    dsi_id: number,
    dsi_img_url: string,
    current_scheme_yn: string,
    galary_img_yn: string
}
export class DisplaySchemeSlotListData {
    private readonly dss_slot_id: number;
    private readonly dss_scheme_id: number;
    private readonly dss_name: string;
    private readonly dss_from_date: string;
    private readonly dss_to_date: string;
    private readonly dsi_id: number;
    private readonly dsi_img_url: string;
    private readonly current_scheme_yn: string;
    private readonly galary_img_yn: string;

    constructor(props: DisplaySchemeSlotListDataProps) {
        this.dss_slot_id = props.dss_slot_id;
        this.dss_scheme_id = props.dss_scheme_id;
        this.dss_name = props.dss_name;
        this.dss_from_date = props.dss_from_date;
        this.dss_to_date = props.dss_to_date;
        this.dsi_id = props.dsi_id;
        this.dsi_img_url = props.dsi_img_url;
        this.current_scheme_yn = props.current_scheme_yn;
        this.galary_img_yn = props.galary_img_yn;
    }

    public get DssSlotId(): number {
        return this.dss_slot_id;
    }
    public get DssSchemeId(): number {
        return this.dss_scheme_id;
    }

    public get DssName(): string {
        return this.dss_name;
    }

    public get DssFromDate(): string {
        return this.dss_from_date;
    }
    public get DssToDate(): string {
        return this.dss_to_date;
    }

    public get DsiId(): number {
        return this.dsi_id;
    }

    public get DsiImgUrl(): string {
        return this.dsi_img_url;
    }

    public get CurrentSchemeYn(): string {
        return this.current_scheme_yn;
    }

    public get GalaryImgYn(): string {
        return this.galary_img_yn;
    }

}