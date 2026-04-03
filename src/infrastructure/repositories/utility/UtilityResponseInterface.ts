
export interface I_ShadeCardList {
    shade_card_category_name: string;
    shade_card_details: ShadeCardDetailsDataProps[];
}

export interface ShadeCardDetailsDataProps {
    id: number;
    shade_card_name: string;
    image_url: string;
    doc_url: string;
}