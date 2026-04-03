export interface BrandMediaProps {
    url: string,
    type: string,
}


export class BrandMedia {
    private readonly url: string;
    private readonly type: string;

    constructor(props: BrandMediaProps) {
        this.url = props.url;
        this.type = props.type;
    }

    public get MediaUrl(): string {
        return this.url;
    }

    public get MediaType(): string {
        return this.type;
    }

}