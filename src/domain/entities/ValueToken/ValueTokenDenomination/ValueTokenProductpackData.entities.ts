export interface PackDatum {
    pack_id: number;
    pack_name: string;
    denomination: string;
}

export class ValueTokenProductPackDataEntities {
    private readonly pack_id: number;
    private readonly pack_name: string;
    private readonly denomination: string;

    constructor(props: PackDatum) {
        this.pack_id = props.pack_id;
        this.pack_name = props.pack_name;
        this.denomination = props.denomination;
    }

    public get PackId(): number {
        return this.pack_id;
    }

    public get PackName(): string {
        return this.pack_name;
    }

    public get Denomination(): string {
        return this.denomination;
    }
}