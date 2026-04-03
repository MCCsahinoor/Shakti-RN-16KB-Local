import { ValueTokenProductsDetailsEntities } from "./ValueTokenProductsDetails.entities";

export interface IValueTokenProductsEntities {
    catg_id: number;
    catg_name: string;
    catg_img: string;
    prod_data: ProdDatum[];
}

export interface ProdDatum {
    prod_id: number;
    prod_name: string;
    prod_img: string;
    pack_data: PackDatum[];
}

export interface PackDatum {
    pack_id: number;
    pack_name: string;
    denomination: string;
}

export class ValueTokenProductsDenominationEntities {
    private readonly catg_id: number;
    private readonly catg_name: string;
    private readonly catg_img: string;
    private readonly prod_data: ProdDatum[];

    constructor(props: IValueTokenProductsEntities) {
        this.catg_id = props.catg_id;
        this.catg_name = props.catg_name;
        this.catg_img = props.catg_img;
        this.prod_data = props.prod_data;
    }

    public get CategoryId(): number {
        return this.catg_id;
    }

    public get CategoryName(): string {
        return this.catg_name;
    }

    public get CategoryImage(): string {
        return this.catg_img;
    }

    public get ProductData(): ValueTokenProductsDetailsEntities[] {
        return this.prod_data.map(item => new ValueTokenProductsDetailsEntities(item));
    }

}