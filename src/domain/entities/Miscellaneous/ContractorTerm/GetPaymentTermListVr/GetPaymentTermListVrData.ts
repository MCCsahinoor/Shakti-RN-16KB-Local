export interface GetPaymentTermListVrDataProps {
    mp_lead_gen_id: number;
    mp_srl: number;
    pap_org_name: string;
    mp_acc_partner_id: string;
    m_project_name: string;
    m_site_add: string;
    m_project_code: string;
    mp_acceptace_status: string;
    lov_value: string;
    pap_contractor_phno: string;
}

export class GetPaymentTermListVrData {
    private readonly mp_lead_gen_id: number;
    private readonly mp_srl: number;
    private readonly pap_org_name: string;
    private readonly mp_acc_partner_id: string;
    private readonly m_project_name: string;
    private readonly m_site_add: string;
    private readonly m_project_code: string;
    private readonly mp_acceptace_status: string;
    private readonly lov_value: string;
    private readonly pap_contractor_phno: string;

    constructor(props: GetPaymentTermListVrDataProps) {
        this.mp_lead_gen_id = props.mp_lead_gen_id;
        this.mp_srl = props.mp_srl;
        this.pap_org_name = props.pap_org_name;
        this.mp_acc_partner_id = props.mp_acc_partner_id;
        this.m_project_name = props.m_project_name;
        this.m_site_add = props.m_site_add;
        this.m_project_code = props.m_project_code;
        this.mp_acceptace_status = props.mp_acceptace_status;
        this.lov_value = props.lov_value;
        this.pap_contractor_phno = props.pap_contractor_phno;
    }

    public get MpLeadGenId(): number {
        return this.mp_lead_gen_id;
    }

    public get MpSrl(): number {
        return this.mp_srl;
    }

    public get PapOrgName(): string {
        return this.pap_org_name;
    }

    public get MpAccPartnerId(): string {
        return this.mp_acc_partner_id;
    }

    public get MProjectName(): string {
        return this.m_project_name;
    }

    public get MSiteAdd(): string {
        return this.m_site_add;
    }

    public get MProjectCode(): string {
        return this.m_project_code;
    }

    public get MpAcceptaceStatus(): string {
        return this.mp_acceptace_status;
    }

    public get LovValue(): string {
        return this.lov_value;
    }

    public get PapContractorPhno(): string {
        return this.pap_contractor_phno;
    }
}
