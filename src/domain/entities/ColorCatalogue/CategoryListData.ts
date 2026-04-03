import { CategoryImage, CategoryImageProps } from "./CategoryListImages";

export interface CategoryListProps {
    active: string,
    child: any[],
    description: string,
    id: string,
    images: CategoryImageProps[],
    is_node: boolean,
    name: string,
    search_filters: string[],
    sort_order: number,

}


export class CategoryData {
    private readonly active: string;
    private readonly child: any[];
    private readonly description: string;
    private readonly id: string;
    private readonly images: CategoryImageProps[];
    private readonly is_node: boolean;
    private readonly name: string;
    private readonly search_filters: string[];
    private readonly sort_order: number;


    constructor(props: CategoryListProps) {
        this.active = props.active;
        this.child = props.child;
        this.description = props.description;
        this.id = props.id;
        this.images = props.images;
        this.is_node = props.is_node;
        this.name = props.name;
        this.search_filters = props.search_filters;
        this.sort_order = props.sort_order;
    }
    public get CategoryActive(): string {
        return this.active;
    }
    public get CategoryChild(): any[] {
        return this.child.map((item: any) => {
            return new CategoryData(item);
        })
    }
    public get CategoryDescription(): string {
        return this.description;
    }
    public get CategoryId(): string {
        return this.id;
    }
    public get CategoryImages(): any[] {
        return this.images.map((item: CategoryImageProps) => {
            return new CategoryImage(item);
        });
    }
    public get CategoryIsNode(): boolean {
        return this.is_node;
    }
    public get CategoryName(): string {
        return this.name;
    }
    public get CategorySearchFilters(): string[] {
        return this.search_filters;
    }
    public get CategorySortOrder(): number {
        return this.sort_order;
    }

}