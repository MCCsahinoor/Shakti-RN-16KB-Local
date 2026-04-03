export interface IDealerAcknowledgementDetailsData {
    ack_id: number;
    ack_content: string;
    show_ack_yn: string;
    esam2_visible_yn: string;
    current_status: string;
    updated_by: string;
    updated_on: Date;
    esambandh_login_enable_date: Date;
    agreement_accept_msg: string;
}

export class DealerAcknowledgementDetailsEntities {
    ack_id: number;
    ack_content: string;
    show_ack_yn: string;
    esam2_visible_yn: string;
    current_status: string;
    updated_by: string;
    updated_on: Date;
    esambandh_login_enable_date: Date;
    agreement_accept_msg: string;

    constructor(props: IDealerAcknowledgementDetailsData) {
        this.ack_id = props.ack_id;
        this.ack_content = props.ack_content;
        this.show_ack_yn = props.show_ack_yn;
        this.esam2_visible_yn = props.esam2_visible_yn;
        this.current_status = props.current_status;
        this.updated_by = props.updated_by;
        this.updated_on = props.updated_on;
        this.esambandh_login_enable_date = props.esambandh_login_enable_date;
        this.agreement_accept_msg = props.agreement_accept_msg;
    }

    public get AckId() {
        return this.ack_id;
    }
    public get AckContent() {
        return this.ack_content;
    }

    public get ShowAckYN() {
        return this.show_ack_yn;
    }

    public get Esam2VisibleYN() {
        return this.esam2_visible_yn;
    }

    public get CurrentStatus() {
        return this.current_status;
    }

    public get UpdatedBy() {
        return this.updated_by;
    }

    public get UpdatedOn() {
        return this.updated_on;
    }

    public get EsambandhLoginEnableDate() {
        return this.esambandh_login_enable_date;
    }

    public get AgreementAcceptMsg() {
        return this.agreement_accept_msg;
    }
}