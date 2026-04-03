import { SearchFiltersData, SearchFiltersDataProps } from "./SearchFiltersData";

export interface CategoryDetailsProps {
    name: string;
    description: string;
    search_filters: SearchFiltersDataProps[]
}

export class CategoryDetails {
    private readonly name: string;
    private readonly description: string;
    private readonly search_filters: SearchFiltersDataProps[];

    constructor(props: CategoryDetailsProps) {
        this.name = props.name;
        this.description = props.description;
        this.search_filters = props.search_filters;
    }

    public get CategoryDetailsName(): string {
        return this.name;
    }

    public get CategoryDetailsDescription(): string {
        return this.description;
    }

    public get CategoryDetailsSearchFilter(): SearchFiltersData[] {
        return (this.search_filters || []).map(
            item => new SearchFiltersData(item as any)
        );
    }


}
