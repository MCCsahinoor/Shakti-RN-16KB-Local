export interface I_Status_Update {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: null;
    Msg: Msg;
}

export interface I_Urban_Lead_Order_Confirmation {
    UserValid: UserValid;
    NoOfRecord: number;
    UsedToken: number;
    Ds: null;
    Msg: Msg;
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