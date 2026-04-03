export interface GetSiteMappingDealerApprovalDataProps {
    sm_id: number,
    smv_id: number,
    sm_depot: string,
    sm_depot_name: string,
    referred_by: string,
    sm_painter_code: string,
    sm_painter_name: string,
    sm_customer_name: string,
    sm_town: string,
    sm_pin: string,
    sm_mobile: string,
    sm_project_value: string,
    sm_status: string,
    sm_hs_appl: string,
    sm_address: string,
    sm_city: string,
    sm_state: string,
    sm_landmark: string,
    sm_lead_id: string,
    smv_val: string,
    approve_yn: string,
    smv_approve_by: string,
    smv_approve_on: string
}

export class GetSiteMappingDealerApprovalData {
    private readonly sm_id: number;
    private readonly smv_id: number;
    private readonly sm_depot: string;
    private readonly sm_depot_name: string;
    private readonly referred_by: string;
    private readonly sm_painter_code: string;
    private readonly sm_painter_name: string;
    private readonly sm_customer_name: string;
    private readonly sm_town: string;
    private readonly sm_pin: string;
    private readonly sm_mobile: string;
    private readonly sm_project_value: string;
    private readonly sm_status: string;
    private readonly sm_hs_appl: string;
    private readonly sm_address: string;
    private readonly sm_city: string;
    private readonly sm_state: string;
    private readonly sm_landmark: string;
    private readonly sm_lead_id: string;
    private readonly smv_val: string;
    private readonly approve_yn: string;
    private readonly smv_approve_by: string;
    private readonly smv_approve_on: string;

    constructor(props: GetSiteMappingDealerApprovalDataProps) {
        this.sm_id = props.sm_id;
        this.smv_id = props.smv_id;
        this.sm_depot = props.sm_depot;
        this.sm_depot_name = props.sm_depot_name;
        this.referred_by = props.referred_by;
        this.sm_painter_code = props.sm_painter_code;
        this.sm_painter_name = props.sm_painter_name;
        this.sm_customer_name = props.sm_customer_name;
        this.sm_town = props.sm_town;
        this.sm_pin = props.sm_pin;
        this.sm_mobile = props.sm_mobile;
        this.sm_project_value = props.sm_project_value;
        this.sm_status = props.sm_status;
        this.sm_hs_appl = props.sm_hs_appl;
        this.sm_address = props.sm_address;
        this.sm_city = props.sm_city;
        this.sm_state = props.sm_state;
        this.sm_landmark = props.sm_landmark;
        this.sm_lead_id = props.sm_lead_id;
        this.smv_val = props.smv_val;
        this.approve_yn = props.approve_yn;
        this.smv_approve_by = props.smv_approve_by;
        this.smv_approve_on = props.smv_approve_on;
    }

    public get SmId(): number {
        return this.sm_id;
    }

    public get SmvId(): number {
        return this.smv_id;
    }

    public get SmDepot(): string {
        return this.sm_depot;
    }

    public get SmDepotName(): string {
        return this.sm_depot_name;
    }

    public get ReferredBy(): string {
        return this.referred_by;
    }

    public get SmPainterCode(): string {
        return this.sm_painter_code;
    }

    public get SmPainterName(): string {
        return this.sm_painter_name;
    }

    public get SmCustomerName(): string {
        return this.sm_customer_name;
    }

    public get SmTown(): string {
        return this.sm_town;
    }

    public get SmPin(): string {
        return this.sm_pin;
    }

    public get SmMobile(): string {
        return this.sm_mobile;
    }

    public get SmProjectValue(): string {
        return this.sm_project_value;
    }

    public get SmStatus(): string {
        return this.sm_status;
    }

    public get SmHsAppl(): string {
        return this.sm_hs_appl;
    }

    public get SmAddress(): string {
        return this.sm_address;
    }

    public get SmCity(): string {
        return this.sm_city;
    }

    public get SmState(): string {
        return this.sm_state;
    }

    public get SmLandmark(): string {
        return this.sm_landmark;
    }

    public get SmLeadId(): string {
        return this.sm_lead_id;
    }

    public get SmvVal(): string {
        return this.smv_val;
    }

    public get ApproveYn(): string {
        return this.approve_yn;
    }

    public get SmvApproveBy(): string {
        return this.smv_approve_by;
    }

    public get SmvApproveOn(): string {
        return this.smv_approve_on;
    }
}
