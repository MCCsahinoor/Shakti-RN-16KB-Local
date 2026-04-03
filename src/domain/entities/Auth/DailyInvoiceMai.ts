export interface I_DailyInvoiceMail {
    acct_code: string;
    acct_name: string;
    acct_mail_id: string;
    mail_change_note: string;
}

export class DailyInvoiceMailEntities {
    private readonly acct_code: string;
    private readonly acct_name: string;
    private readonly acct_mail_id: string;
    private readonly mail_change_note: string;

    constructor(props: I_DailyInvoiceMail) {
        this.acct_code = props.acct_code;
        this.acct_name = props.acct_name;
        this.acct_mail_id = props.acct_mail_id;
        this.mail_change_note = props.mail_change_note;
    }

    public get AccountCode(): string {
        return this.acct_code;
    }
    public get AccountName(): string {
        return this.acct_name;
    }
    public get AccountMailId(): string {
        return this.acct_mail_id;
    }
    public get MailChangeNote(): string {
        return this.mail_change_note;
    }
}