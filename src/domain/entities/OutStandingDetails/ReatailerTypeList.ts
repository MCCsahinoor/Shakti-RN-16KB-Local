export interface IRetailerTypeItem {
    RTLR_CODE: string;
    RTLR_NAME: string;
    SEQ: number;
    DEPOT_CODE: string;
    listDashboardRetailerModel: any | null;
}

export interface RetailerTypeListResponse {
    UserValid: { ValidUserYN: string };
    NoOfRecord: number;
    Ds: Array<{ Value: Array<IRetailerTypeItem> }>;
}

export interface RetailerTypeListResult {
    result: RetailerTypeList[];
    isValid: boolean;
}

export class RetailerTypeList implements IRetailerTypeItem {
    RTLR_CODE: string = '';
    RTLR_NAME: string = '';
    SEQ: number = 0;
    DEPOT_CODE: string = '';
    listDashboardRetailerModel: any | null = null;

    constructor(data: Partial<IRetailerTypeItem>) {
        Object.assign(this, {
            ...data,
        });
    }

    static processResponse(
        response: RetailerTypeListResponse,
    ): RetailerTypeListResult {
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
