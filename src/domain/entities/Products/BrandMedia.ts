export interface BrandMediaProps {
    type: string;
    url: string;
    file_name: string | null;
    seq: number | null;
    desc: string | null;
}
export class BrandMedia {
    private readonly type: string;
    private readonly url: string;
    private readonly file_name: string | null;
    private readonly seq: number | null;
    private readonly desc: string | null;

    constructor(props: BrandMediaProps) {
        this.type = props.type;
        this.url = props.url;
        this.file_name = props.file_name;
        this.seq = props.seq;
        this.desc = props.desc;
    }

    public BrandMediaType(): string {
        return this.type;
    }

    public BrandMediaUrl(): string {
        return this.url;
    }

    public BrandMediaFileName(): string | null {
        return this.file_name;
    }

    public BrandMediaSequence(): number | null {
        return this.seq;
    }

    public BrandMediaDesc(): string | null {
        return this.desc;
    }
}
