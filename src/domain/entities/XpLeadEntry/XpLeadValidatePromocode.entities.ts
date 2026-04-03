export interface IValidatePromocodeResult {
    msg: string;
    cnt: number;
}

export class ValidatePromocodeResult {
    private readonly msg: string;
    private readonly cnt: number;

    constructor(data: IValidatePromocodeResult) {
        this.msg = data.msg || '';
        this.cnt = typeof data.cnt === 'number' ? data.cnt : 0;
    }

    public get Msg(): string {
        return this.msg;
    }

    public get Count(): number {
        return this.cnt;
    }
}

export class ValidatePromocodeResponse {
    private readonly results: ValidatePromocodeResult[];

    constructor(data: any) {
        // Expects data to be the array assigned to the "Ds" key
        if (Array.isArray(data)) {
            const dsFromArray = data.find((item: any) => item?.Key === 'Ds')?.Value || [];
            this.results = (dsFromArray || []).map((item: any) => new ValidatePromocodeResult({ ...item }));
        }
        else if (data && typeof data === 'object') {
            const dsFromArray = data.Ds || [];
            this.results = (dsFromArray || []).map((item: any) => new ValidatePromocodeResult({ ...item }));
        }
        else {
            this.results = [];
        }

    }

    public get Results(): ValidatePromocodeResult[] {
        return this.results || [];
    }
}
