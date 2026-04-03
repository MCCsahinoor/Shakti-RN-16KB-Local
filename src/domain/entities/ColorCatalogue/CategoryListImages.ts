export interface CategoryImageProps {
    url: string,
    caption: string,
    seq: number,
    doc_name: string
}


export class CategoryImage {
    private readonly url: string;
    private readonly caption: string;
    private readonly seq: number;
    private readonly doc_name: string;

    constructor(props: CategoryImageProps) {
        this.url = props.url;
        this.caption = props.caption;
        this.seq = props.seq;
        this.doc_name = props.doc_name;
    }

    public get ImageUrl(): string {
        return this.url;
    }

    public get Imagecaption(): string {
        return this.caption;
    }

    public get Imageseq(): number {
        return this.seq;
    }

    public get ImageDocName(): string {
        return this.doc_name;
    }

}