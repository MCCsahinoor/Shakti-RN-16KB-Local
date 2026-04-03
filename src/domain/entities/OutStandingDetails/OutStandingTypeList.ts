export interface IOutStandingTypeItem {
    lov_type: string;
    lov_code: string;
    lov_value: string;
    lov_shrt_desc: string;
    lov_value_seq: number;
    lov_field1_value: string | null;
    lov_field2_value: string | null;
    lov_field3_value: string | null;
    created_user: string | null;
    created_date: string | null;
    modified_user: string | null;
    modified_date: string | null;
    deleted_user: string | null;
    deleted_date: string | null;
    active: string;
    lovList: any | null;
}

export interface OutStandingTypeListResponse {
    UserValid: { ValidUserYN: string };
    NoOfRecord: number;
    Ds: Array<{ Value: Array<IOutStandingTypeItem> }>;
}

export interface OutStandingTypeListResult {
    result: OutStandingTypeList[];
    isValid: boolean;
}

export class OutStandingTypeList implements IOutStandingTypeItem {
    lov_type: string = '';
    lov_code: string = '';
    lov_value: string = '';
    lov_shrt_desc: string = '';
    lov_value_seq: number = 0;
    lov_field1_value: string | null = null;
    lov_field2_value: string | null = null;
    lov_field3_value: string | null = null;
    created_user: string | null = null;
    created_date: string | null = null;
    modified_user: string | null = null;
    modified_date: string | null = null;
    deleted_user: string | null = null;
    deleted_date: string | null = null;
    active: string = 'Y';
    lovList: any | null = null;

    constructor(data: Partial<IOutStandingTypeItem>) {
        Object.assign(this, {
            ...data,
        });
    }

    static processResponse(
        response: OutStandingTypeListResponse,
    ): OutStandingTypeListResult {
        if (
            !response?.UserValid?.ValidUserYN ||
            response.UserValid.ValidUserYN !== 'Y' ||
            response.NoOfRecord <= 0
        ) {
            return { result: [], isValid: false };
        }
        return {
            result: response.Ds[0].Value,
            isValid: response.UserValid.ValidUserYN === 'Y',
        };
    }
}
