export interface IAccountStatusData {
    A_c_status: string | null;
    credit_limit: string | null;
    os: string | null;
    available_balance: string | null;
    cei: string | null;
    cheques_in_hand: string | null;
    vid_text: string | null;
}

export class AccountStatusEntity {
    private readonly A_c_status: string | null;
    private readonly credit_limit: string | null;
    private readonly os: string | null;
    private readonly available_balance: string | null;
    private readonly cei: string | null;
    private readonly cheques_in_hand: string | null;
    private readonly vid_text: string | null;

    constructor(props: IAccountStatusData) {
        this.A_c_status = props.A_c_status ?? null;
        this.credit_limit = props.credit_limit ?? null;
        this.os = props.os ?? null;
        this.available_balance = props.available_balance ?? null;
        this.cei = props.cei ?? null;
        this.cheques_in_hand = props.cheques_in_hand ?? null;
        this.vid_text = props.vid_text ?? null;
    }

    public get AC_status() {
        return this.A_c_status;
    }

    public get Credit_limit() {
        return this.credit_limit;
    }

    public get Os() {
        return this.os;
    }

    public get Available_balance() {
        return this.available_balance;
    }

    public get Cei() {
        return this.cei;
    }

    public get Cheques_in_hand() {
        return this.cheques_in_hand;
    }

    public get Vid_text() {
        return this.vid_text;
    }
}
