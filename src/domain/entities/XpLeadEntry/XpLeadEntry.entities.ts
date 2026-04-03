export class validatePincodeData {
    private readonly pin_code: string;
    private readonly pin_city: string;
    private readonly pin_state: string;
    private readonly DepotName: string;
    private readonly DepotCode: string;
    private readonly msg: string;
    constructor(data: any) {
        this.pin_code = data.pin_code;
        this.pin_city = data.pin_city;
        this.pin_state = data.pin_state;
        this.DepotName = data.DepotName;
        this.DepotCode = data.DepotCode;
        this.msg = data.message || data.Msg || '';
    }
    public get PinCode(): string {
        return this.pin_code;
    }
    public get PinCity(): string {
        return this.pin_city;
    }
    public get PinState(): string {
        return this.pin_state;
    }
    public get depot_name(): string {
        return this.DepotName;
    }
    public get depot_code(): string {
        return this.DepotCode;
    }
    public get message(): string {
        return this.msg;
    }
}

export class validatePincodeDataResponse {
    private readonly validatePincodeData: validatePincodeData[];
    private readonly msg: string;
    constructor(data: any) {
        // Handle two possible response shapes:
        // 1) Key/Value array: [{ Key: 'Ds', Value: [...] }, { Key: 'Msg', Value: '...' }]
        // 2) Plain object: { Ds: [...], Msg: '...' }
        if (Array.isArray(data)) {
            const msgFromArray = data.find((item: any) => item?.Key === 'Msg')?.Value || '';
            const dsFromArray = data.find((item: any) => item?.Key === 'Ds')?.Value || [];
            this.msg = msgFromArray || '';
            this.validatePincodeData = (dsFromArray || []).map((item: any) => new validatePincodeData({ ...item, message: this.msg }));
        } else if (data && typeof data === 'object') {
            this.msg = data.Msg || '';
            const ds = data.Ds || [];
            this.validatePincodeData = (ds || []).map((item: any) => new validatePincodeData({ ...item, message: this.msg }));
        } else {
            this.msg = '';
            this.validatePincodeData = [];
        }
    }

    public get ValidatePincodeData(): validatePincodeData[] {
        return this.validatePincodeData;
    }
    public get Msg(): string {
        return this.msg;
    }
}