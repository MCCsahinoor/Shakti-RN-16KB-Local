export interface IApplicableDealerGstScheme {
    sh_id: number;
    scheme_id: string;
    scheme_name: string;
    scheme_from_dt: string;
    scheme_to_dt: string;
    new_scheme: string;
}

export class ApplicableDealerGstScheme {
    private readonly sh_id: number;
    private readonly scheme_id: string;
    private readonly scheme_name: string;
    private readonly scheme_from_dt: string;
    private readonly scheme_to_dt: string;
    private readonly new_scheme: string;

    constructor(props: IApplicableDealerGstScheme) {
        this.sh_id = props.sh_id;
        this.scheme_id = props.scheme_id;
        this.scheme_name = props.scheme_name;
        this.scheme_from_dt = props.scheme_from_dt;
        this.scheme_to_dt = props.scheme_to_dt;
        this.new_scheme = props.new_scheme;
    }

    public get Sh_id() {
        return this.sh_id;
    }

    public get Scheme_id() {
        return this.scheme_id;
    }

    public get Scheme_name() {
        return this.scheme_name;
    }

    public get Scheme_from_dt() {
        return this.scheme_from_dt;
    }

    public get Scheme_to_dt() {
        return this.scheme_to_dt;
    }

    public get New_scheme() {
        return this.new_scheme;
    }
}