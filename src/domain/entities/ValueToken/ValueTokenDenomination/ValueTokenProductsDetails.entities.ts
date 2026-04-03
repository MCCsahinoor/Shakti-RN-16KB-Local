import { ValueTokenProductPackDataEntities } from "./ValueTokenProductpackData.entities";

export interface IProdDetails {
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

export class ValueTokenProductsDetailsEntities {
    private readonly prod_id: number;
    private readonly prod_name: string;
    private readonly prod_img: string;
    private readonly pack_data: PackDatum[];

    constructor(props: IProdDetails) {
        this.prod_id = props.prod_id;
        this.prod_name = props.prod_name;
        this.prod_img = props.prod_img;
        this.pack_data = props.pack_data;
    }

    public get ProductId(): number {
        return this.prod_id;
    }

    public get ProductName(): string {
        return this.prod_name;
    }

    public get ProductImage(): string {
        return this.prod_img;
    }

    public get ProductPackData(): ValueTokenProductPackDataEntities[] {
        return this.pack_data.map(item => new ValueTokenProductPackDataEntities(item));
    }

}