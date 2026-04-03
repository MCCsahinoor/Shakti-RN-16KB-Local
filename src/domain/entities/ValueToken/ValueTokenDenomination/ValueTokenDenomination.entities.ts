export interface IValueTokenDenominationEntities {
    ordr: string;
    regn: string;
}

export class ValueTokenDenominationEntities {
    private readonly regn: string;
    private readonly ordr: string;

    constructor(props: IValueTokenDenominationEntities) {
        this.ordr = props.ordr;
        this.regn = props.regn;
    }

    public get Region(): string {
        return this.regn;
    }

    public get Order(): string {
        return this.ordr;
    }

}


