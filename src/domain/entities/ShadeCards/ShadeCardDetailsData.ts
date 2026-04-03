export interface ShadeCardDetailsDataProps {
    id: number;
    shade_card_name: string;
    image_url: string;
    doc_url: string;
}

export class ShadeCardDetailsData {
    private readonly id: number;
    private readonly shade_card_name: string;
    private readonly image_url: string;
    private readonly doc_url: string;

    constructor(props: ShadeCardDetailsDataProps) {
        this.id = props.id;
        this.shade_card_name = props.shade_card_name;
        this.image_url = props.image_url;
        this.doc_url = props.doc_url;
    }

    public get ShadeCardId(): number {
        return this.id;
    }

    public get ShadeCardName(): string {
        return this.shade_card_name;
    }

    public get ShadeCardImageUrl(): string {
        return this.image_url;
    }

    public get ShadeCardDocUrl(): string {
        return this.doc_url;
    }
}
