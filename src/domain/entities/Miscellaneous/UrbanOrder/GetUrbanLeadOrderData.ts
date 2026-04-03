export interface GetUrbanLeadOrderDataProps {
    cli_auto_id: number;
    cli_lead_id: string;
    regn_new: string;
    depot_code: string;
    depot_name: string;
    mim_name_of_firm: string;
    mim_id: number;
    mobile_number: string;
    address_of_site: string;
    order_id: number;
    order_display_id: string;
    order_date: string;
    order_value: number;
    oh_status: string;
    oh_rejected_remarks: string;
    oh_order_type_cb: string;
    oh_order_type: string;
    dlr_accept_yn: string;
    uloh_dlr_accept_on: string;
    uloh_dlr_accept_by: string;
    uloh_dlr_accept_remarks: string;
    uloh_dealer_code: string;
    rps_name_of_project_site: string;
    tlv_val: string;
    site_address_details: string;
}

export class GetUrbanLeadOrderData {
    private readonly cli_auto_id: number;
    private readonly cli_lead_id: string;
    private readonly regn_new: string;
    private readonly depot_code: string;
    private readonly depot_name: string;
    private readonly mim_name_of_firm: string;
    private readonly mim_id: number;
    private readonly mobile_number: string;
    private readonly address_of_site: string;
    private readonly order_id: number;
    private readonly order_display_id: string;
    private readonly order_date: string;
    private readonly order_value: number;
    private readonly oh_status: string;
    private readonly oh_rejected_remarks: string;
    private readonly oh_order_type_cb: string;
    private readonly oh_order_type: string;
    private readonly dlr_accept_yn: string;
    private readonly uloh_dlr_accept_on: string;
    private readonly uloh_dlr_accept_by: string;
    private readonly uloh_dlr_accept_remarks: string;
    private readonly uloh_dealer_code: string;
    private readonly rps_name_of_project_site: string;
    private readonly tlv_val: string;
    private readonly site_address_details: string;

    constructor(props: GetUrbanLeadOrderDataProps) {
        this.cli_auto_id = props.cli_auto_id;
        this.cli_lead_id = props.cli_lead_id;
        this.regn_new = props.regn_new;
        this.depot_code = props.depot_code;
        this.depot_name = props.depot_name;
        this.mim_name_of_firm = props.mim_name_of_firm;
        this.mim_id = props.mim_id;
        this.mobile_number = props.mobile_number;
        this.address_of_site = props.address_of_site;
        this.order_id = props.order_id;
        this.order_display_id = props.order_display_id;
        this.order_date = props.order_date;
        this.order_value = props.order_value;
        this.oh_status = props.oh_status;
        this.oh_rejected_remarks = props.oh_rejected_remarks;
        this.oh_order_type_cb = props.oh_order_type_cb;
        this.oh_order_type = props.oh_order_type;
        this.dlr_accept_yn = props.dlr_accept_yn;
        this.uloh_dlr_accept_on = props.uloh_dlr_accept_on;
        this.uloh_dlr_accept_by = props.uloh_dlr_accept_by;
        this.uloh_dlr_accept_remarks = props.uloh_dlr_accept_remarks;
        this.uloh_dealer_code = props.uloh_dealer_code;
        this.rps_name_of_project_site = props.rps_name_of_project_site;
        this.tlv_val = props.tlv_val;
        this.site_address_details = props.site_address_details;
    }

    public get CliAutoId(): number {
        return this.cli_auto_id;
    }

    public get CliLeadId(): string {
        return this.cli_lead_id;
    }

    public get RegnNew(): string {
        return this.regn_new;
    }

    public get DepotCode(): string {
        return this.depot_code;
    }

    public get DepotName(): string {
        return this.depot_name;
    }

    public get MimNameOfFirm(): string {
        return this.mim_name_of_firm;
    }

    public get MimId(): number {
        return this.mim_id;
    }

    public get MobileNumber(): string {
        return this.mobile_number;
    }

    public get AddressOfSite(): string {
        return this.address_of_site;
    }

    public get OrderId(): number {
        return this.order_id;
    }

    public get OrderDisplayId(): string {
        return this.order_display_id;
    }

    public get OrderDate(): string {
        return this.order_date;
    }

    public get OrderValue(): number {
        return this.order_value;
    }

    public get OhStatus(): string {
        return this.oh_status;
    }

    public get OhRejectedRemarks(): string {
        return this.oh_rejected_remarks;
    }

    public get OhOrderTypeCb(): string {
        return this.oh_order_type_cb;
    }

    public get OhOrderType(): string {
        return this.oh_order_type;
    }

    public get DlrAcceptYn(): string {
        return this.dlr_accept_yn;
    }

    public get UlohDlrAcceptOn(): string {
        return this.uloh_dlr_accept_on;
    }

    public get UlohDlrAcceptBy(): string {
        return this.uloh_dlr_accept_by;
    }

    public get UlohDlrAcceptRemarks(): string {
        return this.uloh_dlr_accept_remarks;
    }

    public get UlohDealerCode(): string {
        return this.uloh_dealer_code;
    }

    public get RpsNameOfProjectSite(): string {
        return this.rps_name_of_project_site;
    }

    public get TlvVal(): string {
        return this.tlv_val;
    }

    public get SiteAddressDetails(): string {
        return this.site_address_details;
    }
}
