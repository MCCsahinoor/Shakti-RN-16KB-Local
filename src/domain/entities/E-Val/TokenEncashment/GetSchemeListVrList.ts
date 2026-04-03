import { GetSchemeListVrDS, GetSchemeListVrDSProps } from "./GetSchemeListVrDS";
export interface MsgType {
    en: string;
    hi: string;
    pa: string;
    bn: string;
    te: string;
    ml: string;
    ta: string;
    kn: string;
    mr: string;
    gu: string;
}

export interface GetSchemeListVrListProps {
    UserValid: string;
    NoOfRecord: number;
    Ds: GetSchemeListVrDSProps[];
    Msg: MsgType;
}

export class GetSchemeListVrList {
    private readonly UserValid: string;
    private readonly NoOfRecord: number;
    private readonly Ds: GetSchemeListVrDSProps[];
    private readonly Msg: MsgType;

    constructor(props: GetSchemeListVrListProps) {
        this.UserValid = props.UserValid;
        this.NoOfRecord = props.NoOfRecord;
        this.Ds = props.Ds;
        this.Msg = props.Msg;

    }
    public get PendingCNUserValid(): string {
        return this.UserValid;
    }

    public get PendingCNNoOfRecord(): number {
        return this.NoOfRecord;
    }

    public get ListDs(): GetSchemeListVrDS[] {
        return this.Ds.map((item) => new GetSchemeListVrDS(item as any));
    }

    public get Message(): MsgType {
        return this.Msg;
    }

    public get EnglishMessage(): string {
        return this.Msg.en;
    }
}