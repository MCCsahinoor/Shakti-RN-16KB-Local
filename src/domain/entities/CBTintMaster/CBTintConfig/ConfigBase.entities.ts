export interface I_ConfigBaseValue {
    prd_code: string;
    prd_desc: string;
}

export class ConfigBaseEntities {
    private readonly prd_code: string;
    private readonly prd_desc: string;

    constructor(props: I_ConfigBaseValue) {
        this.prd_code = props.prd_code;
        this.prd_desc = props.prd_desc;
    }

    public get PrdCode(): string {
        return this.prd_code;
    }

    public get PrdDesc(): string {
        return this.prd_desc;
    }
}
