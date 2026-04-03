export interface IPainterListResult {
    Ds: Array<{
        depot_code: string;
        painter_guid: string;
        painter_name: string;
    }>;
    Msg?: string;
}

export class PainterList {
    private readonly depot_code: string;
    private readonly painter_guid: string;
    private readonly painter_name: string;

    constructor(data: any) {
        this.depot_code = String(data?.depot_code ?? "");
        this.painter_guid = String(data?.painter_guid ?? "");
        this.painter_name = String(data?.painter_name ?? "");
    }

    public get DepotCode(): string {
        return this.depot_code;
    }
    public get PainterGuid(): string {
        return this.painter_guid;
    }
    public get PainterName(): string {
        return this.painter_name;
    }
}

export class PainterListResponse {
    private readonly painters: PainterList[];
    private readonly msg: string;

    constructor(data: any) {
        // Support both shapes:
        // 1) [{ Key: 'Ds', Value: [...] }, { Key: 'Msg', Value: '...' }]
        // 2) { Ds: [...], Msg: '...' }
        if (Array.isArray(data)) {
            const msgFromArray = data.find((item: any) => item?.Key === 'Msg')?.Value || "";
            const dsFromArray = data.find((item: any) => item?.Key === 'Ds')?.Value || [];
            this.msg = msgFromArray || "";
            this.painters = (dsFromArray || []).map((item: any) => new PainterList({ ...item }));
        } else if (data && typeof data === 'object') {
            this.msg = data.Msg || "";
            const ds = data.Ds || [];
            this.painters = (ds || []).map((item: any) => new PainterList({ ...item }));
        } else {
            this.msg = "";
            this.painters = [];
        }
    }

    public get Painters(): PainterList[] {
        return this.painters;
    }
    public get Msg(): string {
        return this.msg;
    }
}