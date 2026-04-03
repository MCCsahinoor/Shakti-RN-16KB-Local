export interface DebitNotesDetailsProps {
    DocNo: string,
    SchemeId: string,
    Description: string
}

export class DebitNotesDetails {
    private readonly DocNo: string;
    private readonly SchemeId: string;
    private readonly Description: string;

    constructor(props: DebitNotesDetailsProps) {
        this.DocNo = props.DocNo;
        this.SchemeId = props.SchemeId;
        this.Description = props.Description;
    }

    public get CreditNotesDetailsDocNo(): string {
        return this.DocNo;
    }

    public get CreditNotesDetailsSchemeId(): string {
        return this.SchemeId;
    }

    public get CreditNotesDetailsDescription(): string {
        return this.Description;
    }

}
