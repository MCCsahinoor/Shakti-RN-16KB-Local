export interface SearchFiltersDataProps {
    filter_desc: string;
    filter_id: string;
    filter_image_name: string;
    filter_image_url: string;
    filter_name: string;
    filter_seq: number;
}

export class SearchFiltersData {
    private readonly filter_desc: string;
    private readonly filter_id: string;
    private readonly filter_image_name: string;
    private readonly filter_image_url: string;
    private readonly filter_name: string;
    private readonly filter_seq: number;

    constructor(props: SearchFiltersDataProps) {
        this.filter_desc = props.filter_desc;
        this.filter_id = props.filter_id;
        this.filter_image_name = props.filter_image_name;
        this.filter_image_url = props.filter_image_url;
        this.filter_name = props.filter_name;
        this.filter_seq = props.filter_seq;
    }

    public get SearchFiltersDataFilterDesc(): string {
        return this.filter_desc;
    }

    public get SearchFiltersDataFilterId(): string {
        return this.filter_id;
    }

    public get SearchFiltersDataFilterImageName(): string {
        return this.filter_image_name;
    }

    public get SearchFiltersDataFilterImageUrl(): string {
        return this.filter_image_url;
    }

    public get SearchFiltersDataFilterName(): string {
        return this.filter_name;
    }

    public get SearchFiltersDataFilterSeq(): number {
        return this.filter_seq;
    }
}
