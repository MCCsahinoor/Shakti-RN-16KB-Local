export interface UspListDataProps {
    id: number;
    usp_desc: string;
    serial_no: number;
}

export class UspListData {
    private readonly id: number;
    private readonly usp_desc: string;
    private readonly serial_no: number;

    constructor(props: UspListDataProps) {
        this.id = props.id;
        this.usp_desc = props.usp_desc;
        this.serial_no = props.serial_no;
    }

    public get UspListDataId(): number {
        return this.id;
    }

    public get UspListDataUspDesc(): string {
        return this.usp_desc;
    }

    public get UspListDataSerialNo(): number {
        return this.serial_no;
    }
}
