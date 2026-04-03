import { ShadeCardDetailsData, ShadeCardDetailsDataProps } from "./ShadeCardDetailsData";

export interface ShadeCardListProps {
    shade_card_category_name: string;
    shade_card_details: ShadeCardDetailsDataProps[];
}

export class ShadeCardData {
    private readonly shade_card_category_name: string;
    private readonly shade_card_details: ShadeCardDetailsDataProps[];

    constructor(props: ShadeCardListProps) {
        this.shade_card_category_name = props.shade_card_category_name;
        this.shade_card_details = props.shade_card_details;
    }

    public get ShadeCardCategoryName(): string {
        return this.shade_card_category_name;
    }

    public get ShadeCardDetails(): ShadeCardDetailsData[] {
        return (this.shade_card_details || []).map(
            item => new ShadeCardDetailsData(item)
        );
    }
}
