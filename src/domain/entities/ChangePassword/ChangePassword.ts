


// export interface changePasswordProps {
//     UserValid: string;
//     NoOfRecord: number;
//     Ds: changePasswordDsProps[]
// }

export interface changePasswordProps {
    UserValid:        UserValid;
    NoOfRecord:       number;
    UsedToken:        number;
    Ds:               null;
    Msg:              Msg;
    ObjStr:           string;
    Extra_string:     string;
    CorrectionFlag:   string;
    MismatchReason:   string;
    SfTokenType:      string;
    PainterCode:      string;
    PainterMobileNo:  string;
    PainterName:      string;
    CreatedTimestamp: string;
    DealerName:       string;
}

export interface Msg {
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

export interface UserValid {
    ValidUserYN: string;
}


// export class changePassword {
//     private readonly UserValid: string;
//     private readonly NoOfRecord: number;
//     private readonly Ds: changePasswordDsProps[];

//     constructor(props: changePasswordProps ) {
//         this.UserValid = props.UserValid;
//         this.NoOfRecord = props.NoOfRecord;
//         this.Ds = props.Ds;
//     }
//     public get changePasswordUserValid(): string {
//         return this.UserValid;
//     }

//     public get changePasswordNoOfRecord(): number {
//         return this.NoOfRecord;
//     }


//     public get changePasswordDs(): any[] {
//         return this.Ds.map((item: changePasswordDsProps) => {
//             return new changePasswordDs(item);
//         });
//     }
// }