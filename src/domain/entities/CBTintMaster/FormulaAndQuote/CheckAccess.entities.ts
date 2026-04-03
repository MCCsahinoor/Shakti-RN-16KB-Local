export interface I_CheckAccessValue {
    msg: string;
    validatestatus: string;
}

export class CheckAccessEntities {
    private readonly msg: string;
    private readonly validatestatus: string;

    constructor(props: I_CheckAccessValue) {
        this.msg = props.msg;
        this.validatestatus = props.validatestatus;
    }

    public get Msg(): string {
        return this.msg;
    }

    public get ValidateStatus(): string {
        return this.validatestatus;
    }
}
