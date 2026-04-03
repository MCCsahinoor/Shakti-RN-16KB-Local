export interface IMaterialReqGroupListEntities {
    grp_code: number;
    grp_desc: string;
    asp_value: number;
}

export class MaterialReqGroupListEntities {
    private readonly grp_code: number;
    private readonly grp_desc: string;
    private readonly asp_value: number;

    constructor(props: IMaterialReqGroupListEntities) {
        this.grp_code = props.grp_code;
        this.grp_desc = props.grp_desc;
        this.asp_value = props.asp_value;
    }

    public get GroupCode(): number {
        return this.grp_code;
    }

    public get GroupDesc(): string {
        return this.grp_desc;
    }

    public get AspValue(): number {
        return this.asp_value;
    }
}