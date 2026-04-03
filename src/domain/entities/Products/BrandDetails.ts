import { BrandMedia, BrandMediaProps } from "./BrandMedia";
import { BrandMetafield, BrandMetafieldProps } from "./BrandMetafield";

export interface BrandDetailsProps {
    id: string;
    brand_name: string;
    brand_alias: string;
    brand_desc: string;
    b2b_brand_desc: string;
    brand_short_desc: string;
    brand_type_desc: string;
    brand_type: string;
    prd_type: string;
    prd_type_desc: string;
    brand_media: BrandMediaProps[];
    brand_categories: string[];
    published: boolean;
    brand_usp: any[];
    brand_sort_order: number;
    brand_avg_price: number;
    brand_rating: number;
    brand_rating_count: number;
    brand_review_count: number;
    downloadables: BrandMediaProps[];
    brand_metafields: BrandMetafieldProps[];
    product_codes: any[];
    config_sku_codes: any[];
    actual_sku_codes: any[];
    config_applicable_depot: any[];
    actual_applicable_depot: any[];
    cross_selling_brands: string[];
    up_selling_brands: string[];
    is_update: boolean;
    created_user: string;
    created_date: string;
    modified_user: string;
    modified_date: Date;
    deleted_user: string;
    deleted_date: string;
    active: string;
}
export class BrandDetails {
    private readonly id: string;
    private readonly brand_name: string;
    private readonly brand_alias: string;
    private readonly brand_desc: string;
    private readonly b2b_brand_desc: string;
    private readonly brand_short_desc: string;
    private readonly brand_type_desc: string;
    private readonly brand_type: string;
    private readonly prd_type: string;
    private readonly prd_type_desc: string;
    private readonly brand_media: BrandMediaProps[];
    private readonly brand_categories: string[];
    private readonly published: boolean;
    private readonly brand_usp: any[];
    private readonly brand_sort_order: number;
    private readonly brand_avg_price: number;
    private readonly brand_rating: number;
    private readonly brand_rating_count: number;
    private readonly brand_review_count: number;
    private readonly downloadables: BrandMediaProps[];
    private readonly brand_metafields: BrandMetafieldProps[];
    private readonly product_codes: any[];
    private readonly config_sku_codes: any[];
    private readonly actual_sku_codes: any[];
    private readonly config_applicable_depot: any[];
    private readonly actual_applicable_depot: any[];
    private readonly cross_selling_brands: string[];
    private readonly up_selling_brands: string[];
    private readonly is_update: boolean;
    private readonly created_user: string;
    private readonly created_date: string;
    private readonly modified_user: string;
    private readonly modified_date: Date;
    private readonly deleted_user: string;
    private readonly deleted_date: string;
    private readonly active: string;

    constructor(props: BrandDetailsProps) {
        this.id = props.id;
        this.brand_name = props.brand_name;
        this.brand_alias = props.brand_alias;
        this.brand_desc = props.brand_desc;
        this.b2b_brand_desc = props.b2b_brand_desc;
        this.brand_short_desc = props.brand_short_desc;
        this.brand_type_desc = props.brand_type_desc;
        this.brand_type = props.brand_type;
        this.prd_type = props.prd_type;
        this.prd_type_desc = props.prd_type_desc;
        this.brand_media = props.brand_media;
        this.brand_categories = props.brand_categories;
        this.published = props.published;
        this.brand_usp = props.brand_usp;
        this.brand_sort_order = props.brand_sort_order;
        this.brand_avg_price = props.brand_avg_price;
        this.brand_rating = props.brand_rating;
        this.brand_rating_count = props.brand_rating_count;
        this.brand_review_count = props.brand_review_count;
        this.downloadables = props.downloadables;
        this.brand_metafields = props.brand_metafields;
        this.product_codes = props.product_codes;
        this.config_sku_codes = props.config_sku_codes;
        this.actual_sku_codes = props.actual_sku_codes;
        this.config_applicable_depot = props.config_applicable_depot;
        this.actual_applicable_depot = props.actual_applicable_depot;
        this.cross_selling_brands = props.cross_selling_brands;
        this.up_selling_brands = props.up_selling_brands;
        this.is_update = props.is_update;
        this.created_user = props.created_user;
        this.created_date = props.created_date;
        this.modified_user = props.modified_user;
        this.modified_date = props.modified_date;
        this.deleted_user = props.deleted_user;
        this.deleted_date = props.deleted_date;
        this.active = props.active;
    }
    public get BrandDetailsId(): string {
        return this.id;
    }
    public get BrandDetailsBrandName(): string {
        return this.brand_name;
    }
    public get BrandDetailsBrandAlias(): string {
        return this.brand_alias;
    }
    public get BrandDetailsBrandDesc(): string {
        return this.brand_desc;
    }
    public get BrandDetailsB2BBrandDesc(): string {
        return this.b2b_brand_desc;
    }
    public get BrandDetailsBrandShortDesc(): string {
        return this.brand_short_desc;
    }
    public get BrandDetailsBrandTypeDesc(): string {
        return this.brand_type_desc;
    }
    public get BrandDetailsBrandType(): string {
        return this.brand_type;
    }
    public get BrandDetailsPrdType(): string {
        return this.prd_type;
    }
    public get BrandDetailsPrdTypeDesc(): string {
        return this.prd_type_desc;
    }
    public get BrandDetailsBrandMedia(): BrandMedia[] {
        return (this.brand_media || []).map(
            item => new BrandMedia(item as any)
        );
    }
    public get BrandDetailsBrandCategories(): string[] {
        return this.brand_categories;
    }
    public get BrandDetailsPublished(): boolean {
        return this.published;
    }
    public get BrandDetailsBrandUsp(): any[] {
        return this.brand_usp;
    }
    public get BrandDetailsBrandSortOrder(): number {
        return this.brand_sort_order;
    }
    public get BrandDetailsBrandAvgPrice(): number {
        return this.brand_avg_price;
    }
    public get BrandDetailsBrandRating(): number {
        return this.brand_rating;
    }
    public get BrandDetailsBrandRatingCount(): number {
        return this.brand_rating_count;
    }
    public get BrandDetailsBrandReviewCount(): number {
        return this.brand_review_count;
    }
    public get BrandDetailsDownloadables(): BrandMedia[] {
        return (this.downloadables || []).map(
            item => new BrandMedia(item as any)
        );
    }
    public get BrandDetailsBrandMetafields(): BrandMetafield[] {
        return (this.brand_metafields || []).map(
            item => new BrandMetafield(item as any)
        );
    }
    public get BrandDetailsProductCodes(): any[] {
        return this.product_codes;
    }
    public get BrandDetailsConfigSkuCodes(): any[] {
        return this.config_sku_codes;
    }
    public get BrandDetailsActualSkuCodes(): any[] {
        return this.actual_sku_codes;
    }
    public get BrandDetailsConfigApplicableDepot(): any[] {
        return this.config_applicable_depot;
    }
    public get BrandDetailsActualApplicableDepot(): any[] {
        return this.actual_applicable_depot;
    }
    public get BrandDetailsCrossSellingBrands(): string[] {
        return this.cross_selling_brands;
    }
    public get BrandDetailsUpSellingBrands(): string[] {
        return this.up_selling_brands;
    }
    public get BrandDetailsIsUpdate(): boolean {
        return this.is_update;
    }
    public get BrandDetailsCreatedUser(): string {
        return this.created_user;
    }
    public get BrandDetailsCreatedDate(): string {
        return this.created_date;
    }
    public get BrandDetailsModifiedUser(): string {
        return this.modified_user;
    }
    public get BrandDetailsModifiedDate(): Date {
        return this.modified_date;
    }
    public get BrandDetailsDeletedUser(): string {
        return this.deleted_user;
    }
    public get BrandDetailsDeletedDate(): string {
        return this.deleted_date;
    }
    public get BrandDetailsActive(): string {
        return this.active;
    }
}