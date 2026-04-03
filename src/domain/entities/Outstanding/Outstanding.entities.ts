export interface IOutStandingSlabWiseListRowResponse {
    slab: string;
    os_amt: number;
    os_perc: string;
    highlighed_YN: string;
    seq: string;
}

export interface IOutStandingTotalResponse {
    slabData: IOutStandingSlabWiseListRowResponse[]
}

export class OutstandingEntityTotal {
    private readonly _slabData: IOutStandingSlabWiseListRowResponse[];

    constructor(props: IOutStandingSlabWiseListRowResponse[]) {
        this._slabData = props;
    }

    get slabData(): IOutStandingSlabWiseListRowResponse[] {
        return this._slabData;
    }

    // Get only the Total O/S amount
    get totalOutstandingAmount(): number | null {
        const totalEntry = this.slabData && this.slabData.length > 0 ? this.slabData.find(item => item.slab.trim() === "Total O/S") : null;
        return totalEntry ? totalEntry.os_amt : null;
    }

    public OutstandingIntoJSON(): IOutStandingTotalResponse {
        return { slabData: this.slabData };
    }
}



export class OutstandingEntitySlabWiseList {
    private readonly slab: string;
    private readonly os_amt: number;
    private readonly os_perc: string;
    private readonly highlighed_YN: string;
    private readonly seq: string;


    constructor(props: IOutStandingSlabWiseListRowResponse) {
        this.slab = props.slab;
        this.os_amt = props.os_amt;
        this.os_perc = props.os_perc;
        this.highlighed_YN = props.highlighed_YN;
        this.seq = props.seq;
    }

    public get Slab(): string {
        return this.slab;
    }

    public get OsAmt(): number {
        return this.os_amt;
    }

    public get OsPerc(): string {
        return this.os_perc;
    }

    public get HighlighedYN(): string {
        return this.highlighed_YN;
    }

    public get Seq(): string {
        return this.seq;
    }

    public get label(): string {
        return this.slab.replace(/\s*Days/g, '');
    }

    public get value(): number {
        return this.os_amt;
    }

    public get color(): string {
        const trimedSlab = this.slab.replace(/[\s]*Days|\s/g, '');
        const colorMap = {
            "<7": "#34495e",
            "8-14": "#e74c3c",
            "15-21": "#3f51b5",
            "22-30": "#f39c12",
            "31-45": "#e74c3c",
            "46-60": "#27ae60",
            "61-90": "#3498db",
            "91-180": "#2ecc71",
            "181+": "#746C70"
        };
        return (colorMap[trimedSlab as keyof typeof colorMap] || "#95a5a6");
    }


    public get BackgroundColor(): string {
        const trimedSlab = this.slab.replace(/[\s]*Days|\s/g, '');
        const colorMap = {
            "<7": "#34495e20",
            "8-14": "#e74c3c20",
            "15-21": "#3f51b520",
            "22-30": "#f39c1220",
            "31-45": "#e74c3c20",
            "46-60": "#27ae6020",
            "61-90": "#3498db20",
            "91-180": "#2ecc7120",
            "181+": "#95a5a620"
        };
        return this.highlighed_YN === 'Y' ? (colorMap[trimedSlab as keyof typeof colorMap] || "#95a5a620") : "#ffffff";
    }

    public OutstandingIntoJSON() {
        const { slab, os_amt, os_perc, highlighed_YN, seq } = this;
        return {
            Slab: slab,
            OsAmt: os_amt,
            OsPerc: os_perc,
            HighlighedYN: highlighed_YN,
            Seq: seq,
            value: os_amt,
            label: slab.replace(/\s*Days/g, '')
        };
    }
}
