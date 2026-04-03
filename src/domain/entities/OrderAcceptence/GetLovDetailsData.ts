export interface GetLovDetailsDataProps {
    lov_type: string,
    lov_code: string,
    lov_value: string,
    lov_shrt_desc: string,
    lov_value_seq: number,
    lov_field1_value: string,
    lov_field2_value: string,
    lov_field3_value: string,
    created_user: string,
    created_date: string,
    modified_user: string,
    modified_date: string,
    deleted_user: string,
    deleted_date: string,
    active: string,
}

export class GetLovDetailsData {
    private readonly lov_type: string;
    private readonly lov_code: string;
    private readonly lov_value: string;
    private readonly lov_shrt_desc: string;
    private readonly lov_value_seq: number;
    private readonly lov_field1_value: string;
    private readonly lov_field2_value: string;
    private readonly lov_field3_value: string;
    private readonly created_user: string;
    private readonly created_date: string;
    private readonly modified_user: string;
    private readonly modified_date: string;
    private readonly deleted_user: string;
    private readonly deleted_date: string;
    private readonly active: string;

    constructor(props: GetLovDetailsDataProps) {
        this.lov_type = props.lov_type;
        this.lov_code = props.lov_code;
        this.lov_value = props.lov_value;
        this.lov_shrt_desc = props.lov_shrt_desc;
        this.lov_value_seq = props.lov_value_seq;
        this.lov_field1_value = props.lov_field1_value;
        this.lov_field2_value = props.lov_field2_value;
        this.lov_field3_value = props.lov_field3_value;
        this.created_user = props.created_user;
        this.created_date = props.created_date;
        this.modified_user = props.modified_user;
        this.modified_date = props.modified_date;
        this.deleted_user = props.deleted_user;
        this.deleted_date = props.deleted_date;
        this.active = props.active;
    }

    public get LovType(): string {
        return this.lov_type;
    }

    public get LovCode(): string {
        return this.lov_code;
    }

    public get LovValue(): string {
        return this.lov_value;
    }

    public get LovShortDesc(): string {
        return this.lov_shrt_desc;
    }

    public get LovValueSeq(): number {
        return this.lov_value_seq;
    }

    public get LovField1Value(): string {
        return this.lov_field1_value;
    }

    public get LovField2Value(): string {
        return this.lov_field2_value;
    }

    public get LovField3Value(): string {
        return this.lov_field3_value;
    }

    public get CreatedUser(): string {
        return this.created_user;
    }

    public get CreatedDate(): string {
        return this.created_date;
    }

    public get ModifiedUser(): string {
        return this.modified_user;
    }

    public get ModifiedDate(): string {
        return this.modified_date;
    }

    public get DeletedUser(): string {
        return this.deleted_user;
    }

    public get DeletedDate(): string {
        return this.deleted_date;
    }

    public get Active(): string {
        return this.active;
    }
}
