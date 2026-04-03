import { BrandMedia, BrandMediaProps } from "./BrandListMedia";
import { CategoryImage, CategoryImageProps } from "./CategoryListImages";

export interface BrandListProps {
    active: string,
    brand_alias: string,
    brand_avg_price: number,
    brand_categories: string[],
    brand_media: BrandMediaProps[],
    brand_metafields: string[],
    brand_name: string,
    brand_rating: number,
    brand_rating_count: number,
    brand_review_count: number,
    brand_short_desc: string,
    brand_sort_order: number,
    brand_type: string,
    brand_type_desc: string,
    brand_usp: string[],
    id: string,
    prd_type: string,
    prd_type_desc: string,
    published: boolean,
}
export class BrandData {
    private readonly active: string;
    private readonly brand_alias: string;
    private readonly brand_avg_price: number;
    private readonly brand_categories: string[];
    private readonly brand_media: BrandMediaProps[];
    private readonly brand_metafields: string[];
    private readonly brand_name: string;
    private readonly brand_rating: number;
    private readonly brand_rating_count: number;
    private readonly brand_review_count: number;
    private readonly brand_short_desc: string;
    private readonly brand_sort_order: number;
    private readonly brand_type: string;
    private readonly brand_type_desc: string;
    private readonly brand_usp: string[];
    private readonly id: string;
    private readonly prd_type: string;
    private readonly prd_type_desc: string;
    private readonly published: boolean;



    constructor(props: BrandListProps) {
        this.active = props.active;
        this.brand_alias = props.brand_alias;
        this.brand_avg_price = props.brand_avg_price;
        this.brand_categories = props.brand_categories;
        this.brand_media = props.brand_media;
        this.brand_metafields = props.brand_metafields;
        this.brand_name = props.brand_name;
        this.brand_rating = props.brand_rating;
        this.brand_rating_count = props.brand_rating_count;
        this.brand_review_count = props.brand_review_count;
        this.brand_short_desc = props.brand_short_desc;
        this.brand_sort_order = props.brand_sort_order;
        this.brand_type = props.brand_type;
        this.brand_type_desc = props.brand_type_desc;
        this.brand_usp = props.brand_usp;
        this.id = props.id;
        this.prd_type = props.prd_type;
        this.prd_type_desc = props.prd_type_desc;
        this.published = props.published;


    }
    public get BrandActive(): string {
        return this.active;
    }
    public get BrandAlias(): string {
        return this.brand_alias;
    }
    public get BrandAvgPrice(): number {
        return this.brand_avg_price;
    }
    public get BrandCategoriess(): any[] {
        return this.brand_categories.map((item: any) => {
            return new BrandData(item);
        })
    }
    public get BrandMetafields(): any[] {
        return this.brand_metafields.map((item: any) => {
            return new BrandData(item);
        })
    }
    public get BrandMedia(): any[] {
        return this.brand_media.map((item: any) => {
            return new BrandMedia(item);
        })
    }
    // public get Brand(): any[] {
    //     return this.images.map((item: CategoryImageProps) => {
    //         return new CategoryImage(item);
    //     });
    // }
    public get BranName(): string {
        return this.brand_name;
    }
    public get BrandRating(): number {
        return this.brand_rating;
    }
    public get BrandRatingCount(): number {
        return this.brand_rating_count;
    }
    public get BrandReviewCount(): number {
        return this.brand_review_count;
    }
    public get BrandShortDesc(): string {
        return this.brand_short_desc;
    }
    public get BrandSortOrder(): number {
        return this.brand_sort_order;
    }
    public get BrandType(): string {
        return this.brand_type;
    }
    public get BrandTypeDesc(): string {
        return this.brand_type_desc;
    }
    public get BrandUsp(): any[] {
        return this.brand_usp.map((item: any) => {
            return new BrandData(item);
        })
    }
    public get BrandId(): string {
        return this.id;
    }
    public get BrandPrdType(): string {
        return this.prd_type;
    }
    public get BrandPrdTypeDesc(): string {
        return this.prd_type_desc;
    }
    public get BrandPublished(): boolean {
        return this.published;
    }






}