export interface SortByLovDataProps {
    active: string
    created_date: string
    created_user: string
    deleted_date: string
    deleted_user: string
    lov_code: string
    lov_field1_value: string
    lov_field2_value: string
    lov_field3_value: string
    lov_seq: number
    lov_shrt_desc: string
    lov_type: string
    lov_value: string
    modifeid_user: string
    modified_date: string
}

export class SortByLovData {
    private readonly active: string;
    private readonly created_date: string;
    private readonly created_user: string;
    private readonly deleted_date: string;
    private readonly deleted_user: string;
    private readonly lov_code: string;
    private readonly lov_field1_value: string;
    private readonly lov_field2_value: string;
    private readonly lov_field3_value: string;
    private readonly lov_seq: number;
    private readonly lov_shrt_desc: string;
    private readonly lov_type: string;
    private readonly lov_value: string;
    private readonly modifeid_user: string;
    private readonly modified_date: string;

    constructor(props: SortByLovDataProps) {
        this.active = props.active;
        this.created_date = props.created_date;
        this.created_user = props.created_user;
        this.deleted_date = props.deleted_date;
        this.deleted_user = props.deleted_user;
        this.lov_code = props.lov_code;
        this.lov_field1_value = props.lov_field1_value;
        this.lov_field2_value = props.lov_field2_value;
        this.lov_field3_value = props.lov_field3_value;
        this.lov_seq = props.lov_seq;
        this.lov_shrt_desc = props.lov_shrt_desc;
        this.lov_type = props.lov_type;
        this.lov_value = props.lov_value;
        this.modifeid_user = props.modifeid_user;
        this.modified_date = props.modified_date;
    }

    public get SortByLovActive(): string {
        return this.active;
    }

    public get SortByLovCreatedDate(): string {
        return this.created_date;
    }

    public get SortByLovCreatedUser(): string {
        return this.created_user;
    }

    public get SortByLovDeletedDate(): string {
        return this.deleted_date;
    }

    public get SortByLovDeletedUser(): string {
        return this.deleted_user;
    }

    public get SortByLovCode(): string {
        return this.lov_code;
    }

    public get SortByLovField1Value(): string {
        return this.lov_field1_value;
    }

    public get SortByLovField2Value(): string {
        return this.lov_field2_value;
    }

    public get SortByLovField3Value(): string {
        return this.lov_field3_value;
    }

    public get SortByLovSeq(): number {
        return this.lov_seq;
    }

    public get SortByLovShortDesc(): string {
        return this.lov_shrt_desc;
    }

    public get SortByLovType(): string {
        return this.lov_type;
    }

    public get SortByLovValue(): string {
        return this.lov_value;
    }

    public get SortByLovModifiedUser(): string {
        return this.modifeid_user;
    }

    public get SortByLovModifiedDate(): string {
        return this.modified_date;
    }
}
