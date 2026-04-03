export interface SchemeListDataProps {
    depot_code: string,
    dealer_code: string,
    dealer_name: string,
    cr: number,
    os: number,
    editablr_yn: string,
    DistributorDealerLinkList: string
}
export class SchemeListData {
    private readonly depot_code: string;
    private readonly dealer_code: string;
    private readonly dealer_name: string;
    private readonly cr: number;
    private readonly os: number;
    private readonly editablr_yn: string;
    private readonly DistributorDealerLinkList: string;

    constructor(props: SchemeListDataProps) {
        this.depot_code = props.depot_code;
        this.dealer_code = props.dealer_code;
        this.dealer_name = props.dealer_name;
        this.cr = props.cr;
        this.os = props.os;
        this.editablr_yn = props.editablr_yn;
        this.DistributorDealerLinkList = props.DistributorDealerLinkList;
    }

    public get DepotCode(): string {
        return this.depot_code;
    }

    public get DealerCode(): string {
        return this.dealer_code;
    }

    public get DealerName(): string {
        return this.dealer_name;
    }

    public get Cr(): number {
        return this.cr;
    }

    public get Os(): number {
        return this.os;
    }

    public get EditablrYn(): string {
        return this.editablr_yn;
    }

    public get SchemeDistributorDealerLinkList(): string {
        return this.DistributorDealerLinkList;
    }

}